import {
    useEffect,
    useState
} from "react";

import {
    CalendarDays,
    Clock,
    Stethoscope,
    User,
    ArrowRight,
    CheckCircle2
} from "lucide-react";

import {
    Link
} from "react-router-dom";

import api from "../../api/axios";

import usePatientAuthStore
    from "../../store/patientAuthStore";


/* =========================================================
   TYPES
========================================================= */

interface DashboardStats {

    appointments: number;

    consultations: number;

}


interface Doctor {

    _id?: string;

    firstName?: string;

    lastName?: string;

    name?: string;

    specialization?: string;

}


interface UpcomingAppointment {

    _id: string;

    appointmentDate: string;

    appointmentTime: string;

    status: string;

    doctor?: Doctor;

}


interface NextFollowUp {

    _id: string;

    followUpDate: string;

    consultationNumber?: string;

    doctor?: Doctor;

}


/* =========================================================
   COMPONENT
========================================================= */

const Dashboard = () => {

    const patient =
        usePatientAuthStore(
            state => state.patient
        );


    /* =====================================================
       STATE
    ===================================================== */

    const [
        stats,
        setStats
    ] = useState<DashboardStats>({

        appointments: 0,

        consultations: 0

    });


    const [
        upcomingAppointment,
        setUpcomingAppointment
    ] =
        useState<UpcomingAppointment | null>(
            null
        );


    const [
        nextFollowUp,
        setNextFollowUp
    ] =
        useState<NextFollowUp | null>(
            null
        );


    const [
        loading,
        setLoading
    ] = useState(true);


    /* =====================================================
       LOAD DASHBOARD
    ===================================================== */

    useEffect(() => {

        loadDashboard();

    }, []);


    const loadDashboard = async () => {

        try {

            setLoading(true);


            const res =
                await api.get(
                    "/patient/dashboard"
                );


            const data =
                res.data?.data || {};


            setStats({

                appointments:
                    data.stats?.appointments || 0,

                consultations:
                    data.stats?.consultations || 0

            });


            setUpcomingAppointment(
                data.upcomingAppointment || null
            );


            setNextFollowUp(
                data.nextFollowUp || null
            );

        } catch (error) {

            console.error(
                "Patient Dashboard Error:",
                error
            );

        } finally {

            setLoading(false);

        }

    };


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    const formatDate = (
        date?: string
    ) => {

        if (!date) {

            return "—";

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


    /* =====================================================
       DOCTOR NAME
    ===================================================== */

    const doctorName = (
        doctor?: Doctor
    ) => {

        if (!doctor) {

            return "Doctor";

        }


        if (doctor.name) {

            return doctor.name;

        }


        const name =
            `Dr. ${
                doctor.firstName || ""
            } ${
                doctor.lastName || ""
            }`.trim();


        return name || "Doctor";

    };


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-8">


            {/* =================================================
               WELCOME
            ================================================= */}

            <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl p-8 text-white">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                    <div>

                        <p className="text-blue-100">

                            Welcome back

                        </p>


                        <h1 className="text-3xl font-bold mt-1">

                            {
                                patient?.firstName ||
                                "Patient"
                            }

                            {" "}

                            {
                                patient?.lastName ||
                                ""
                            }

                        </h1>


                        <p className="mt-3 text-blue-100">

                            Patient ID:

                            {" "}

                            <span className="font-semibold text-white">

                                {
                                    patient?.patientId ||
                                    "—"
                                }

                            </span>

                        </p>

                    </div>


                    <div className="bg-white/10 backdrop-blur rounded-xl px-5 py-4">

                        <p className="text-sm text-blue-100">

                            Account Status

                        </p>


                        <p className="font-semibold mt-1">

                            ● Active

                        </p>

                    </div>

                </div>

            </div>


            {/* =================================================
               STATISTICS
            ================================================= */}

            <div className="grid md:grid-cols-2 gap-6">


                {/* Appointments */}

                <div className="bg-white rounded-xl shadow p-6">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">

                                Appointments

                            </p>


                            <h2 className="text-3xl font-bold mt-2">

                                {
                                    loading
                                        ? "..."
                                        : stats.appointments
                                }

                            </h2>

                        </div>


                        <CalendarDays
                            size={34}
                            className="text-blue-600"
                        />

                    </div>


                    <Link
                        to="/patient/appointments"
                        className="inline-flex items-center gap-1 text-blue-600 text-sm mt-5"
                    >

                        View appointments

                        <ArrowRight
                            size={15}
                        />

                    </Link>

                </div>


                {/* Consultations */}

                <div className="bg-white rounded-xl shadow p-6">

                    <div className="flex justify-between">

                        <div>

                            <p className="text-gray-500">

                                Consultations

                            </p>


                            <h2 className="text-3xl font-bold mt-2">

                                {
                                    loading
                                        ? "..."
                                        : stats.consultations
                                }

                            </h2>

                        </div>


                        <Stethoscope
                            size={34}
                            className="text-green-600"
                        />

                    </div>

                </div>

            </div>


            {/* =================================================
               NEXT FOLLOW-UP
            ================================================= */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-6 border-b">

                    <div className="flex items-center gap-3">

                        <CalendarDays
                            className="text-blue-600"
                            size={24}
                        />

                        <div>

                            <h2 className="text-xl font-bold">

                                Next Follow-up

                            </h2>


                            <p className="text-sm text-gray-500 mt-1">

                                Your next recommended visit

                            </p>

                        </div>

                    </div>

                </div>


                <div className="p-6">

                    {loading ? (

                        <div className="py-8 text-center">

                            <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />

                            <p className="text-gray-500 mt-3">

                                Loading follow-up...

                            </p>

                        </div>

                    ) : nextFollowUp ? (

                        <div>

                            <div className="grid md:grid-cols-3 gap-6">


                                {/* DATE */}

                                <div className="bg-blue-50 rounded-xl p-5">

                                    <div className="flex items-center gap-2">

                                        <CalendarDays
                                            size={20}
                                            className="text-blue-600"
                                        />

                                        <p className="text-sm text-gray-500">

                                            Follow-up Date

                                        </p>

                                    </div>


                                    <p className="text-2xl font-bold text-blue-700 mt-3">

                                        {
                                            formatDate(
                                                nextFollowUp.followUpDate
                                            )
                                        }

                                    </p>

                                </div>


                                {/* DOCTOR */}

                                <div className="bg-slate-50 rounded-xl p-5">

                                    <div className="flex items-center gap-2">

                                        <User
                                            size={20}
                                            className="text-gray-600"
                                        />

                                        <p className="text-sm text-gray-500">

                                            Doctor

                                        </p>

                                    </div>


                                    <p className="font-semibold mt-3">

                                        {
                                            doctorName(
                                                nextFollowUp.doctor
                                            )
                                        }

                                    </p>


                                    {
                                        nextFollowUp.doctor
                                            ?.specialization && (

                                            <p className="text-sm text-gray-500 mt-1">

                                                {
                                                    nextFollowUp.doctor
                                                        .specialization
                                                }

                                            </p>

                                        )
                                    }

                                </div>


                                {/* CONSULTATION */}

                                <div className="bg-slate-50 rounded-xl p-5">

                                    <div className="flex items-center gap-2">

                                        <Stethoscope
                                            size={20}
                                            className="text-gray-600"
                                        />

                                        <p className="text-sm text-gray-500">

                                            Consultation

                                        </p>

                                    </div>


                                    <p className="font-semibold mt-3">

                                        {
                                            nextFollowUp.consultationNumber ||
                                            "Follow-up Visit"
                                        }

                                    </p>

                                </div>

                            </div>


                            {/* BOOK BUTTON */}

                            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                                <div className="flex items-center gap-2 text-sm text-gray-500">

                                    <CheckCircle2
                                        size={18}
                                        className="text-green-600"
                                    />

                                    Follow-up recommended by your doctor

                                </div>


                                <Link
                                    to={
                                        `/patient/book-appointment?doctor=${
                                            nextFollowUp.doctor?._id || ""
                                        }&date=${
                                            nextFollowUp.followUpDate
                                        }`
                                    }
                                    className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                                >

                                    <CalendarDays
                                        size={18}
                                    />

                                    Book Follow-up Appointment

                                    <ArrowRight
                                        size={17}
                                    />

                                </Link>

                            </div>

                        </div>

                    ) : (

                        <div className="text-center py-10">

                            <CalendarDays
                                size={42}
                                className="mx-auto text-gray-300"
                            />


                            <p className="text-gray-500 mt-4">

                                No follow-up scheduled

                            </p>


                            <Link
                                to="/patient/book-appointment"
                                className="inline-flex items-center gap-2 mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-lg"
                            >

                                Book an Appointment

                                <ArrowRight
                                    size={16}
                                />

                            </Link>

                        </div>

                    )}

                </div>

            </div>


            {/* =================================================
               UPCOMING APPOINTMENT
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="flex items-center justify-between mb-5">

                    <div className="flex items-center gap-3">

                        <Clock
                            className="text-blue-600"
                        />

                        <h2 className="text-xl font-bold">

                            Upcoming Appointment

                        </h2>

                    </div>


                    <Link
                        to="/patient/appointments"
                        className="text-blue-600 text-sm"
                    >

                        View All

                    </Link>

                </div>


                {upcomingAppointment ? (

                    <div className="border rounded-xl p-5">

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">


                            <div>

                                <p className="text-gray-500 text-sm">

                                    Doctor

                                </p>


                                <p className="font-semibold text-lg">

                                    {
                                        doctorName(
                                            upcomingAppointment.doctor
                                        )
                                    }

                                </p>


                                {
                                    upcomingAppointment.doctor
                                        ?.specialization && (

                                        <p className="text-sm text-gray-500">

                                            {
                                                upcomingAppointment.doctor
                                                    .specialization
                                            }

                                        </p>

                                    )
                                }

                            </div>


                            <div>

                                <p className="text-gray-500 text-sm">

                                    Date

                                </p>


                                <p className="font-semibold">

                                    {
                                        formatDate(
                                            upcomingAppointment
                                                .appointmentDate
                                        )
                                    }

                                </p>

                            </div>


                            <div>

                                <p className="text-gray-500 text-sm">

                                    Time

                                </p>


                                <p className="font-semibold">

                                    {
                                        upcomingAppointment
                                            .appointmentTime
                                    }

                                </p>

                            </div>


                            <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">

                                {
                                    upcomingAppointment.status
                                }

                            </span>

                        </div>

                    </div>

                ) : (

                    <div className="border border-dashed rounded-xl p-8 text-center">

                        <CalendarDays
                            size={40}
                            className="mx-auto text-gray-300"
                        />


                        <p className="text-gray-500 mt-3">

                            No upcoming appointment

                        </p>


                        <Link
                            to="/patient/book-appointment"
                            className="inline-flex items-center gap-2 mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                        >

                            Book Appointment

                            <ArrowRight
                                size={16}
                            />

                        </Link>

                    </div>

                )}

            </div>


            {/* =================================================
               QUICK ACTIONS
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-bold mb-5">

                    Quick Actions

                </h2>


                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">


                    {/* BOOK */}

                    <Link
                        to="/patient/book-appointment"
                        className="border rounded-xl p-6 hover:bg-blue-50 hover:border-blue-300 transition"
                    >

                        <CalendarDays
                            size={28}
                            className="mb-3 text-blue-600"
                        />


                        <p className="font-semibold">

                            Book Appointment

                        </p>


                        <p className="text-sm text-gray-500 mt-1">

                            Schedule a visit with a doctor

                        </p>

                    </Link>


                    {/* APPOINTMENTS */}

                    <Link
                        to="/patient/appointments"
                        className="border rounded-xl p-6 hover:bg-blue-50 hover:border-blue-300 transition"
                    >

                        <Clock
                            size={28}
                            className="mb-3 text-indigo-600"
                        />


                        <p className="font-semibold">

                            My Appointments

                        </p>


                        <p className="text-sm text-gray-500 mt-1">

                            View your appointment history

                        </p>

                    </Link>


                    {/* PROFILE */}

                    <Link
                        to="/patient/profile"
                        className="border rounded-xl p-6 hover:bg-blue-50 hover:border-blue-300 transition"
                    >

                        <User
                            size={28}
                            className="mb-3 text-purple-600"
                        />


                        <p className="font-semibold">

                            My Profile

                        </p>


                        <p className="text-sm text-gray-500 mt-1">

                            View your patient information

                        </p>

                    </Link>

                </div>

            </div>

        </div>

    );

};


export default Dashboard;