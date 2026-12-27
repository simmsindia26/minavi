import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    CalendarDays,
    Users,
    Clock,
    ClipboardCheck,
    Play
} from "lucide-react";

import api from "../../api/axios";

import toast from "react-hot-toast";


/* =========================================================
   TYPES
========================================================= */

interface Patient {

    _id?: string;

    patientId?: string;

    firstName?: string;

    lastName?: string;

    gender?: string;

    age?: number;

}


interface QueueItem {

    _id: string;

    tokenNumber?: number;

    appointmentTime?: string;

    status?: string;

    patient?: Patient;

}


interface DashboardData {

    doctor?: any;

    todayAppointments: number;

    completedConsultations: number;

    pendingAppointments: number;

    queue: QueueItem[];

}


/* =========================================================
   DASHBOARD
========================================================= */

const Dashboard = () => {


    const [
        dashboard,
        setDashboard
    ] = useState<DashboardData | null>(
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
                    "/doctor/dashboard"
                );


            const data =
                res.data?.data;


            /*
             * Backend currently returns:
             *
             * doctor
             * todayAppointments
             * completedConsultations
             * pendingAppointments
             *
             * Queue may or may not be returned.
             */

            setDashboard({

                doctor:
                    data?.doctor || null,

                todayAppointments:
                    Number(
                        data?.todayAppointments || 0
                    ),

                completedConsultations:
                    Number(
                        data?.completedConsultations || 0
                    ),

                pendingAppointments:
                    Number(
                        data?.pendingAppointments || 0
                    ),

                queue:
                    Array.isArray(
                        data?.queue
                    )
                        ? data.queue
                        : []

            });

        }

        catch (error: any) {

            console.error(
                "Doctor dashboard error:",
                error
            );


            toast.error(
                error?.response?.data?.message ||
                "Unable to load dashboard"
            );


            /*
             * Keep page from crashing
             */

            setDashboard({

                doctor: null,

                todayAppointments: 0,

                completedConsultations: 0,

                pendingAppointments: 0,

                queue: []

            });

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="
                min-h-[400px]
                flex
                items-center
                justify-center
            ">

                <div className="text-center">

                    <div className="
                        w-10
                        h-10
                        border-4
                        border-gray-200
                        border-t-blue-600
                        rounded-full
                        animate-spin
                        mx-auto
                    " />

                    <p className="
                        mt-4
                        text-gray-500
                    ">

                        Loading dashboard...

                    </p>

                </div>

            </div>

        );

    }


    if (!dashboard) {

        return (

            <div className="
                p-10
                text-center
                text-gray-500
            ">

                Unable to load dashboard.

            </div>

        );

    }


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-8">


            {/* =================================================
               HEADER
            ================================================= */}

            <div>

                <h1 className="
                    text-3xl
                    font-bold
                    text-gray-900
                ">

                    Doctor Dashboard

                </h1>


                <p className="
                    text-gray-500
                    mt-1
                ">

                    Welcome Back
                    {dashboard.doctor?.firstName
                        ? `, Dr. ${dashboard.doctor.firstName}`
                        : ""}

                </p>

            </div>


            {/* =================================================
               STAT CARDS
            ================================================= */}

            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-4
                gap-5
            ">


                {/* =============================================
                   TODAY'S APPOINTMENTS
                ============================================= */}

                <Card

                    title="Today's Appointments"

                    value={
                        dashboard.todayAppointments
                    }

                    icon={
                        <CalendarDays />
                    }

                    color="bg-blue-600"

                />


                {/* =============================================
                   WAITING
                ============================================= */}

                <Card

                    title="Waiting"

                    value={
                        dashboard.pendingAppointments
                    }

                    icon={
                        <Clock />
                    }

                    color="bg-yellow-500"

                />


                {/* =============================================
                   CONSULTATIONS
                ============================================= */}

                <Card

                    title="Completed Consultations"

                    value={
                        dashboard.completedConsultations
                    }

                    icon={
                        <Users />
                    }

                    color="bg-purple-600"

                />


                {/* =============================================
                   COMPLETED
                ============================================= */}

                <Card

                    title="Completed"

                    value={
                        dashboard.completedConsultations
                    }

                    icon={
                        <ClipboardCheck />
                    }

                    color="bg-green-600"

                />

            </div>


            {/* =================================================
               TODAY'S QUEUE
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                shadow
                overflow-hidden
            ">


                {/* =============================================
                   QUEUE HEADER
                ============================================= */}

                <div className="
                    p-5
                    border-b
                    flex
                    items-center
                    justify-between
                ">

                    <div>

                        <h2 className="
                            font-bold
                            text-lg
                        ">

                            Today's Queue

                        </h2>


                        <p className="
                            text-sm
                            text-gray-500
                            mt-1
                        ">

                            Today's patient appointments

                        </p>

                    </div>


                    <Link

                        to="/doctor/appointments"

                        className="
                            text-blue-600
                            hover:text-blue-700
                            font-medium
                            text-sm
                        "

                    >

                        View All

                    </Link>

                </div>


                {/* =============================================
                   QUEUE
                ============================================= */}

                {
                    dashboard.queue.length === 0 ? (

                        <div className="
                            p-12
                            text-center
                        ">

                            <CalendarDays
                                size={42}
                                className="
                                    mx-auto
                                    text-gray-300
                                "
                            />


                            <h3 className="
                                mt-4
                                font-semibold
                                text-gray-700
                            ">

                                No Queue Data

                            </h3>


                            <p className="
                                mt-1
                                text-sm
                                text-gray-500
                            ">

                                Today's appointment
                                queue will appear here.

                            </p>


                            <Link

                                to="/doctor/appointments"

                                className="
                                    inline-block
                                    mt-4
                                    px-4
                                    py-2
                                    rounded-lg
                                    bg-blue-600
                                    text-white
                                    text-sm
                                    hover:bg-blue-700
                                "

                            >

                                View Appointments

                            </Link>

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full">


                                {/* =================================
                                   HEADER
                                ================================= */}

                                <thead>

                                    <tr className="
                                        bg-slate-100
                                    ">

                                        <th className="
                                            p-4
                                            text-left
                                        ">

                                            Token

                                        </th>


                                        <th className="
                                            text-left
                                        ">

                                            Patient

                                        </th>


                                        <th className="
                                            text-left
                                        ">

                                            Gender

                                        </th>


                                        <th className="
                                            text-left
                                        ">

                                            Age

                                        </th>


                                        <th className="
                                            text-left
                                        ">

                                            Time

                                        </th>


                                        <th className="
                                            text-left
                                        ">

                                            Status

                                        </th>


                                        <th>

                                        </th>

                                    </tr>

                                </thead>


                                {/* =================================
                                   BODY
                                ================================= */}

                                <tbody>

                                    {
                                        dashboard.queue.map(
                                            (
                                                item
                                            ) => (

                                                <tr

                                                    key={
                                                        item._id
                                                    }

                                                    className="
                                                        border-t
                                                        hover:bg-gray-50
                                                    "

                                                >


                                                    {/* TOKEN */}

                                                    <td className="
                                                        p-4
                                                        font-semibold
                                                    ">

                                                        #

                                                        {
                                                            item.tokenNumber ??
                                                            "-"
                                                        }

                                                    </td>


                                                    {/* PATIENT */}

                                                    <td>

                                                        {
                                                            item.patient
                                                                ? (
                                                                    [
                                                                        item.patient.firstName,
                                                                        item.patient.lastName
                                                                    ]
                                                                        .filter(Boolean)
                                                                        .join(" ")
                                                                )
                                                                : "Unknown Patient"
                                                        }

                                                    </td>


                                                    {/* GENDER */}

                                                    <td>

                                                        {
                                                            item.patient?.gender ||
                                                            "-"
                                                        }

                                                    </td>


                                                    {/* AGE */}

                                                    <td>

                                                        {
                                                            item.patient?.age ??
                                                            "-"
                                                        }

                                                    </td>


                                                    {/* TIME */}

                                                    <td>

                                                        {
                                                            item.appointmentTime ||
                                                            "-"
                                                        }

                                                    </td>


                                                    {/* STATUS */}

                                                    <td>

                                                        <span className="
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            bg-blue-100
                                                            text-blue-700
                                                            text-sm
                                                        ">

                                                            {
                                                                item.status ||
                                                                "-"
                                                            }

                                                        </span>

                                                    </td>


                                                    {/* ACTION */}

                                                    <td className="p-4">

                                                        {
                                                            item.status ===
                                                            "WAITING" && (

                                                                <Link

                                                                    to={
                                                                        `/doctor/consultation/${item._id}`
                                                                    }

                                                                    className="
                                                                        inline-flex
                                                                        items-center
                                                                        gap-2
                                                                        bg-blue-600
                                                                        hover:bg-blue-700
                                                                        text-white
                                                                        px-4
                                                                        py-2
                                                                        rounded-lg
                                                                        text-sm
                                                                    "

                                                                >

                                                                    <Play
                                                                        size={15}
                                                                    />

                                                                    Start

                                                                </Link>

                                                            )
                                                        }


                                                        {
                                                            item.status ===
                                                            "IN_CONSULTATION" && (

                                                                <Link

                                                                    to={
                                                                        `/doctor/consultation/${item._id}`
                                                                    }

                                                                    className="
                                                                        bg-purple-600
                                                                        hover:bg-purple-700
                                                                        text-white
                                                                        px-4
                                                                        py-2
                                                                        rounded-lg
                                                                        text-sm
                                                                    "

                                                                >

                                                                    Continue

                                                                </Link>

                                                            )
                                                        }


                                                        {
                                                            item.status ===
                                                            "COMPLETED" && (

                                                                <span className="
                                                                    text-green-600
                                                                    text-sm
                                                                    font-medium
                                                                ">

                                                                    Completed

                                                                </span>

                                                            )
                                                        }

                                                    </td>

                                                </tr>

                                            )

                                        )
                                    }

                                </tbody>

                            </table>

                        </div>

                    )

                }

            </div>

        </div>

    );

};


/* =========================================================
   CARD
========================================================= */

interface CardProps {

    title: string;

    value: number;

    icon: React.ReactNode;

    color: string;

}


const Card = ({
    title,
    value,
    icon,
    color
}: CardProps) => {

    return (

        <div className="
            bg-white
            rounded-xl
            shadow
            p-5
        ">

            <div className="
                flex
                justify-between
                items-start
            ">


                <div>

                    <p className="
                        text-gray-500
                        text-sm
                    ">

                        {title}

                    </p>


                    <h2 className="
                        text-3xl
                        font-bold
                        mt-2
                    ">

                        {value}

                    </h2>

                </div>


                <div className={`
                    ${color}
                    text-white
                    p-3
                    rounded-xl
                `}>

                    {icon}

                </div>

            </div>

        </div>

    );

};


export default Dashboard;