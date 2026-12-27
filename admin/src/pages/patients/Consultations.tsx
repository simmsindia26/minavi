import { useEffect, useState } from "react";
import { CalendarDays, CheckCircle2, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";


interface Doctor {
    _id?: string;
    firstName?: string;
    lastName?: string;
}


interface Consultation {
    _id: string;
    createdAt?: string;
    followUpDate?: string;
    status?: string;
    doctor?: Doctor;
}


interface Appointment {
    _id: string;
    appointmentDate?: string;
    consultationType?: string;
    status?: string;
}


const Consultations = () => {

    const [consultations, setConsultations] =
        useState<Consultation[]>([]);

    const [appointments, setAppointments] =
        useState<Appointment[]>([]);

    const [loading, setLoading] =
        useState(true);


    /* ==========================================
       LOAD DATA
    ========================================== */

    useEffect(() => {

        loadData();

    }, []);


    const loadData = async () => {

        try {

            const [
                consultationRes,
                appointmentRes
            ] = await Promise.all([

                api.get(
                    "/patient/consultations"
                ),

                api.get(
                    "/patient/appointments"
                )

            ]);


            setConsultations(
                consultationRes.data?.data || []
            );


            setAppointments(
                appointmentRes.data?.data || []
            );

        }

        catch (error: any) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load consultations"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* ==========================================
       FORMAT DATE
    ========================================== */

    const formatDate = (
        date?: string
    ) => {

        if (!date) {

            return "-";

        }

        return new Date(
            date
        ).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    /* ==========================================
       DOCTOR NAME
    ========================================== */

    const doctorName = (
        doctor?: Doctor
    ) => {

        if (!doctor) {

            return "Doctor";

        }

        return `Dr. ${
            doctor.firstName || ""
        } ${
            doctor.lastName || ""
        }`.trim();

    };


    /* ==========================================
       CHECK FOLLOW-UP BOOKED
    ========================================== */

    const isFollowUpBooked = (
        consultation: Consultation
    ) => {

        if (
            !consultation.followUpDate
        ) {

            return false;

        }


        const followUpDate =
            new Date(
                consultation.followUpDate
            );


        return appointments.some(
            appointment => {

                if (
                    appointment.consultationType !==
                    "FOLLOW_UP"
                ) {

                    return false;

                }


                if (
                    !appointment.appointmentDate
                ) {

                    return false;

                }


                const appointmentDate =
                    new Date(
                        appointment.appointmentDate
                    );


                return (
                    appointmentDate.toDateString() ===
                    followUpDate.toDateString()
                );

            }
        );

    };


    /* ==========================================
       LOADING
    ========================================== */

    if (loading) {

        return (

            <div className="p-6">

                <p className="text-gray-500">

                    Loading...

                </p>

            </div>

        );

    }


    return (

        <div className="space-y-6">

            {/* ======================================
                HEADER
            ====================================== */}

            <div>

                <h1 className="text-3xl font-bold">

                    Consultations

                </h1>

                <p className="text-gray-500">

                    Your consultation and follow-up history

                </p>

            </div>


            {/* ======================================
                LIST
            ====================================== */}

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow
                    overflow-hidden
                "
            >

                {consultations.length === 0 ? (

                    <div
                        className="
                            text-center
                            py-12
                            text-gray-500
                        "
                    >

                        No consultations found.

                    </div>

                ) : (

                    <div>

                        {consultations.map(
                            (consultation) => {

                                const booked =
                                    isFollowUpBooked(
                                        consultation
                                    );


                                return (

                                    <div
                                        key={
                                            consultation._id
                                        }
                                        className="
                                            border-b
                                            last:border-b-0
                                            p-5
                                        "
                                    >

                                        <div
                                            className="
                                                flex
                                                flex-col
                                                md:flex-row
                                                md:items-center
                                                md:justify-between
                                                gap-4
                                            "
                                        >

                                            {/* =================================
                                                LEFT
                                            ================================= */}

                                            <div
                                                className="
                                                    flex
                                                    items-center
                                                    gap-4
                                                "
                                            >

                                                <div
                                                    className="
                                                        p-3
                                                        rounded-xl
                                                        bg-blue-100
                                                        text-blue-600
                                                    "
                                                >

                                                    <CalendarDays
                                                        size={22}
                                                    />

                                                </div>


                                                <div>

                                                    <h3
                                                        className="
                                                            font-semibold
                                                            text-lg
                                                        "
                                                    >

                                                        Consultation

                                                    </h3>


                                                    <p
                                                        className="
                                                            text-gray-500
                                                            text-sm
                                                        "
                                                    >

                                                        {
                                                            doctorName(
                                                                consultation.doctor
                                                            )
                                                        }

                                                    </p>

                                                </div>

                                            </div>


                                            {/* =================================
                                                CONSULTATION DATE
                                            ================================= */}

                                            <div>

                                                <p
                                                    className="
                                                        text-xs
                                                        text-gray-500
                                                    "
                                                >

                                                    Consultation Date

                                                </p>

                                                <p className="font-medium">

                                                    {
                                                        formatDate(
                                                            consultation.createdAt
                                                        )
                                                    }

                                                </p>

                                            </div>


                                            {/* =================================
                                                FOLLOW-UP
                                            ================================= */}

                                            <div>

                                                {consultation.followUpDate ? (

                                                    <div>

                                                        <p
                                                            className="
                                                                text-xs
                                                                text-gray-500
                                                            "
                                                        >

                                                            Follow-up Date

                                                        </p>


                                                        <div
                                                            className="
                                                                flex
                                                                items-center
                                                                gap-2
                                                            "
                                                        >

                                                            <Clock3
                                                                size={16}
                                                                className="text-blue-600"
                                                            />

                                                            <span
                                                                className="
                                                                    font-medium
                                                                    text-blue-600
                                                                "
                                                            >

                                                                {
                                                                    formatDate(
                                                                        consultation.followUpDate
                                                                    )
                                                                }

                                                            </span>

                                                        </div>

                                                    </div>

                                                ) : (

                                                    <span
                                                        className="
                                                            text-gray-400
                                                        "
                                                    >

                                                        No Follow-up

                                                    </span>

                                                )}

                                            </div>


                                            {/* =================================
                                                STATUS / BOOK
                                            ================================= */}

                                            <div>

                                                {consultation.followUpDate ? (

                                                    booked ? (

                                                        <span
                                                            className="
                                                                inline-flex
                                                                items-center
                                                                gap-2
                                                                px-4
                                                                py-2
                                                                rounded-lg
                                                                bg-green-100
                                                                text-green-700
                                                                text-sm
                                                                font-medium
                                                            "
                                                        >

                                                            <CheckCircle2
                                                                size={16}
                                                            />

                                                            Booked

                                                        </span>

                                                    ) : (

                                                        consultation.doctor?._id && (

                                                            <Link
                                                                to={`/patient/book-appointment?doctor=${consultation.doctor._id}&date=${encodeURIComponent(
                                                                    consultation.followUpDate
                                                                )}&followUp=true`}
                                                                className="
                                                                    bg-blue-600
                                                                    hover:bg-blue-700
                                                                    text-white
                                                                    px-4
                                                                    py-2
                                                                    rounded-lg
                                                                    text-sm
                                                                    font-medium
                                                                "
                                                            >

                                                                Book Follow-up

                                                            </Link>

                                                        )

                                                    )

                                                ) : (

                                                    <span
                                                        className="
                                                            px-4
                                                            py-2
                                                            rounded-lg
                                                            bg-green-100
                                                            text-green-700
                                                            text-sm
                                                        "
                                                    >

                                                        <CheckCircle2
                                                            size={14}
                                                            className="inline mr-1"
                                                        />

                                                        Completed

                                                    </span>

                                                )}

                                            </div>

                                        </div>

                                    </div>

                                );

                            }
                        )}

                    </div>

                )}

            </div>

        </div>

    );

};


export default Consultations;