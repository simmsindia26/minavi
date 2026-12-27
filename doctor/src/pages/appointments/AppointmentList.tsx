import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Appointment {

    _id: string;

    appointmentNumber: string;

    tokenNumber: number;

    appointmentDate: string;

    appointmentTime: string;

    status: string;

    patient: {

        firstName: string;

        lastName: string;

        patientId: string;

    };

    doctor: {

        firstName: string;

        lastName: string;

    };

}

const AppointmentList = () => {

    const [appointments, setAppointments] = useState<Appointment[]>([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadAppointments();

    }, []);

    const loadAppointments = async () => {

        try {

            const res = await api.get(
                "/appointments"
            );

            setAppointments(
                res.data.data
            );

        }

        catch {

            toast.error(
                "Unable to load appointments"
            );

        }

        finally {

            setLoading(false);

        }

    };

    const action = async (

        id: string,

        url: string,

        message: string,

        body = {}

    ) => {

        try {

            await api.patch(

                `/appointments/${id}/${url}`,

                body

            );

            toast.success(message);

            loadAppointments();

        }

        catch {

            toast.error("Action failed");

        }

    };

    return (

        <div className="space-y-6">

            <div className="flex justify-between items-center">

                <h1 className="text-3xl font-bold">

                    Appointment Queue

                </h1>

            </div>

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            <th className="p-4">

                                Token

                            </th>

                            <th>

                                Patient

                            </th>

                            <th>

                                Doctor

                            </th>

                            <th>

                                Date

                            </th>

                            <th>

                                Time

                            </th>

                            <th>

                                Status

                            </th>

                            <th>

                                Action

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            loading ?

                                <tr>

                                    <td

                                        colSpan={7}

                                        className="text-center p-10"

                                    >

                                        Loading...

                                    </td>

                                </tr>

                                :

                                appointments.map(item => (

                                    <tr

                                        key={item._id}

                                        className="border-t"

                                    >

                                        <td className="p-4">

                                            #{item.tokenNumber}

                                        </td>

                                        <td>

                                            <div>

                                                <h4>

                                                    {

                                                        item.patient.firstName

                                                    }

                                                    {" "}

                                                    {

                                                        item.patient.lastName

                                                    }

                                                </h4>

                                                <small>

                                                    {

                                                        item.patient.patientId

                                                    }

                                                </small>

                                            </div>

                                        </td>

                                        <td>

                                            Dr.

                                            {" "}

                                            {

                                                item.doctor.firstName

                                            }

                                        </td>

                                        <td>

                                            {

                                                new Date(

                                                    item.appointmentDate

                                                ).toLocaleDateString()

                                            }

                                        </td>

                                        <td>

                                            {

                                                item.appointmentTime

                                            }

                                        </td>

                                        <td>

                                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">

                                                {

                                                    item.status

                                                }

                                            </span>

                                        </td>

                                        <td>

                                            <div className="flex flex-wrap gap-2">

                                                {

                                                    item.status === "BOOKED" && (

                                                        <button

                                                            onClick={() =>

                                                                action(

                                                                    item._id,

                                                                    "check-in",

                                                                    "Checked In"

                                                                )

                                                            }

                                                            className="bg-green-600 text-white px-3 py-1 rounded"

                                                        >

                                                            Check In

                                                        </button>

                                                    )

                                                }

                                                {

                                                    item.status === "CHECKED_IN" && (

                                                        <button

                                                            onClick={() =>

                                                                action(

                                                                    item._id,

                                                                    "waiting",

                                                                    "Moved to Waiting"

                                                                )

                                                            }

                                                            className="bg-yellow-500 text-white px-3 py-1 rounded"

                                                        >

                                                            Waiting

                                                        </button>

                                                    )

                                                }

                                                {

                                                    item.status === "WAITING" && (

                                                        <button

                                                            onClick={() =>

                                                                action(

                                                                    item._id,

                                                                    "start",

                                                                    "Consultation Started"

                                                                )

                                                            }

                                                            className="bg-blue-600 text-white px-3 py-1 rounded"

                                                        >

                                                            Start

                                                        </button>

                                                    )

                                                }

                                                {

                                                    item.status === "IN_CONSULTATION" && (

                                                        <button

                                                            onClick={() =>

                                                                action(

                                                                    item._id,

                                                                    "complete",

                                                                    "Consultation Completed"

                                                                )

                                                            }

                                                            className="bg-purple-600 text-white px-3 py-1 rounded"

                                                        >

                                                            Complete

                                                        </button>

                                                    )

                                                }

                                                {

                                                    !["COMPLETED","CANCELLED"].includes(item.status) && (

                                                        <button

                                                            onClick={() =>

                                                                action(

                                                                    item._id,

                                                                    "cancel",

                                                                    "Appointment Cancelled",

                                                                    {

                                                                        cancelledBy: "RECEPTION",

                                                                        reason: "Cancelled"

                                                                    }

                                                                )

                                                            }

                                                            className="bg-red-600 text-white px-3 py-1 rounded"

                                                        >

                                                            Cancel

                                                        </button>

                                                    )

                                                }

                                            </div>

                                        </td>

                                    </tr>

                                ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

};

export default AppointmentList;