import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

const DoctorProfile = () => {

    const { id } = useParams();

    const [doctor, setDoctor] = useState<any>(null);

    const [schedule, setSchedule] = useState([]);

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        loadDoctor();

    }, []);

    const loadDoctor = async () => {

        try {

            const [

                doctorRes,

                scheduleRes,

                appointmentRes

            ] = await Promise.all([

                api.get(`/doctors/${id}`),

                api.get(`/doctor-schedules/doctor/${id}`),

                api.get(`/appointments/doctor/${id}`)

            ]);

            setDoctor(
                doctorRes.data.data
            );

            setSchedule(
                scheduleRes.data.data
            );

            setAppointments(
                appointmentRes.data.data
            );

        }

        catch {

            toast.error("Unable to load doctor");

        }

    };

    const updateStatus = async (
        status: string
    ) => {

        try {

            await api.patch(

                `/doctors/${id}/status`,

                {

                    consultationStatus: status

                }

            );

            toast.success("Status Updated");

            loadDoctor();

        }

        catch {

            toast.error("Unable to update");

        }

    };

    const toggleAppointment = async () => {

        try {

            await api.patch(

                `/doctors/${id}/appointment`,

                {

                    acceptAppointments:
                        !doctor.acceptAppointments

                }

            );

            loadDoctor();

        }

        catch {

            toast.error("Unable");

        }

    };

    const resetPassword = async () => {

        try {

            const res =
                await api.patch(

                    `/doctors/${id}/reset-password`

                );

            alert(

`Password Reset

Username : ${res.data.data.username}

Password : ${res.data.data.password}`

            );

        }

        catch {

            toast.error("Unable");

        }

    };

    if (!doctor)

        return <div>Loading...</div>;

    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="bg-white rounded-xl shadow p-8">

                <div className="flex justify-between">

                    <div>

                        <h2 className="text-3xl font-bold">

                            Dr. {doctor.firstName} {doctor.lastName}

                        </h2>

                        <p className="text-gray-500">

                            {doctor.department}

                        </p>

                        <p>

                            {doctor.specialization}

                        </p>

                    </div>

                    <div className="flex gap-3">

                        <Link

                            to={`/doctors/${doctor._id}/edit`}

                            className="bg-yellow-500 text-white px-5 py-2 rounded"

                        >

                            Edit

                        </Link>

                        <Link

                            to={`/doctors/${doctor._id}/schedule`}

                            className="bg-blue-600 text-white px-5 py-2 rounded"

                        >

                            Schedule

                        </Link>

                    </div>

                </div>

            </div>

            {/* Stats */}

            <div className="grid grid-cols-4 gap-5">

                <div className="bg-white rounded-xl shadow p-5">

                    <p>Appointments</p>

                    <h2 className="text-3xl font-bold">

                        {appointments.length}

                    </h2>

                </div>

                <div className="bg-white rounded-xl shadow p-5">

                    <p>Fee</p>

                    <h2 className="text-3xl font-bold">

                        ₹{doctor.consultationFee}

                    </h2>

                </div>

                <div className="bg-white rounded-xl shadow p-5">

                    <p>Experience</p>

                    <h2 className="text-3xl font-bold">

                        {doctor.experience} yrs

                    </h2>

                </div>

                <div className="bg-white rounded-xl shadow p-5">

                    <p>Status</p>

                    <h2 className="text-xl font-bold">

                        {doctor.consultationStatus}

                    </h2>

                </div>

            </div>

            {/* Information */}

            <div className="grid grid-cols-2 gap-6">

                <div className="bg-white rounded-xl shadow p-6">

                    <h3 className="font-bold mb-5">

                        Professional Information

                    </h3>

                    <div className="space-y-3">

                        <p>

                            <b>Qualification :</b>

                            {" "}

                            {doctor.qualification}

                        </p>

                        <p>

                            <b>Registration :</b>

                            {" "}

                            {doctor.registrationNumber}

                        </p>

                        <p>

                            <b>Email :</b>

                            {" "}

                            {doctor.email}

                        </p>

                        <p>

                            <b>Mobile :</b>

                            {" "}

                            {doctor.mobile}

                        </p>

                        <p>

                            <b>Languages :</b>

                            {" "}

                            {doctor.languages}

                        </p>

                    </div>

                </div>

                <div className="bg-white rounded-xl shadow p-6">

                    <h3 className="font-bold mb-5">

                        Consultation

                    </h3>

                    <div className="space-y-4">

                        <button

                            onClick={()=>

                                updateStatus("AVAILABLE")

                            }

                            className="bg-green-600 text-white px-4 py-2 rounded"

                        >

                            Available

                        </button>

                        <button

                            onClick={()=>

                                updateStatus("BUSY")

                            }

                            className="bg-yellow-500 text-white px-4 py-2 rounded ml-3"

                        >

                            Busy

                        </button>

                        <button

                            onClick={()=>

                                updateStatus("ON_LEAVE")

                            }

                            className="bg-red-600 text-white px-4 py-2 rounded ml-3"

                        >

                            Leave

                        </button>

                        <hr/>

                        <button

                            onClick={toggleAppointment}

                            className="bg-blue-600 text-white px-5 py-2 rounded"

                        >

                            {

                                doctor.acceptAppointments

                                ?

                                "Disable Appointment"

                                :

                                "Enable Appointment"

                            }

                        </button>

                        <button

                            onClick={resetPassword}

                            className="bg-purple-600 text-white px-5 py-2 rounded ml-3"

                        >

                            Reset Password

                        </button>

                    </div>

                </div>

            </div>

            {/* Weekly Schedule */}

            <div className="bg-white rounded-xl shadow p-6">

                <h3 className="font-bold mb-5">

                    Weekly Schedule

                </h3>

                <table className="w-full">

                    <thead>

                        <tr>

                            <th>Day</th>

                            <th>Morning</th>

                            <th>Evening</th>

                            <th>Slot</th>

                            <th>Patients</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            schedule.map((item:any)=>(

                                <tr key={item.day}>

                                    <td>

                                        {item.day}

                                    </td>

                                    <td>

                                        {

                                            item.sessions[0]?.startTime

                                        }

                                        {" - "}

                                        {

                                            item.sessions[0]?.endTime

                                        }

                                    </td>

                                    <td>

                                        {

                                            item.sessions[1]?.startTime

                                        }

                                        {" - "}

                                        {

                                            item.sessions[1]?.endTime

                                        }

                                    </td>

                                    <td>

                                        {

                                            item.slotDuration

                                        }

                                        min

                                    </td>

                                    <td>

                                        {

                                            item.maxPatients

                                        }

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

            {/* Today's Appointments */}

            <div className="bg-white rounded-xl shadow p-6">

                <h3 className="font-bold mb-5">

                    Appointments

                </h3>

                {

                    appointments.length===0

                    ?

                    <p>No Appointments</p>

                    :

                    appointments.map((item:any)=>(

                        <div

                            key={item._id}

                            className="border-b py-4 flex justify-between"

                        >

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

                                        item.appointmentDate.substring(0,10)

                                    }

                                    {" "}

                                    {

                                        item.appointmentTime

                                    }

                                </small>

                            </div>

                            <span>

                                {

                                    item.status

                                }

                            </span>

                        </div>

                    ))

                }

            </div>

        </div>

    );

};

export default DoctorProfile;