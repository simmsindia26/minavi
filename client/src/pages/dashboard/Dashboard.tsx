import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    Users,
    Calendar,
    UserCheck,
    IndianRupee,
    Clock,
    Stethoscope,
    CreditCard,
    ArrowRight,
    Activity,
    CheckCircle2,
    AlertCircle,
    UserRound,
    RefreshCw
} from "lucide-react";

import api from "../../api/axios";


/* =========================================================
   TYPES
========================================================= */

interface Patient {
    _id?: string;
    patientId?: string;
    firstName?: string;
    lastName?: string;
}

interface Doctor {
    _id: string;
    doctorId?: string;
    firstName?: string;
    lastName?: string;
    department?: string;
    specialization?: string;
    consultationStatus?: string;
}

interface Appointment {
    _id: string;

    appointmentNumber?: string;

    tokenNumber?: number;

    patient?: Patient;

    doctor?: Doctor;

    appointmentDate?: string;

    appointmentTime?: string;

    consultationType?: string;

    status?: string;

    appointmentFee?: number;

    paymentAmount?: number;

    paymentStatus?: string;
}


interface DashboardStats {

    total?: number;

    booked?: number;

    waiting?: number;

    consultation?: number;

    completed?: number;

    cancelled?: number;

}


/* =========================================================
   DASHBOARD
========================================================= */

const Dashboard = () => {

    const [
        stats,
        setStats
    ] = useState<DashboardStats>({});


    const [
        appointments,
        setAppointments
    ] = useState<Appointment[]>([]);


    const [
        doctors,
        setDoctors
    ] = useState<Doctor[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        refreshing,
        setRefreshing
    ] = useState(false);


    /* =====================================================
       LOAD DASHBOARD
    ===================================================== */

    useEffect(() => {

        loadDashboard();

    }, []);


    const loadDashboard = async (
        showLoader = true
    ) => {

        try {

            if (showLoader) {

                setLoading(true);

            }

            else {

                setRefreshing(true);

            }


            const [

                dashboard,

                today,

                doctorList

            ] = await Promise.all([

                api.get(
                    "/appointments/dashboard"
                ),

                api.get(
                    "/appointments/today"
                ),

                api.get(
                    "/doctors"
                )

            ]);


            setStats(
                dashboard.data?.data || {}
            );


            setAppointments(
                today.data?.data || []
            );


            setDoctors(
                doctorList.data?.data || []
            );

        }

        catch (err) {

            console.error(
                "Dashboard error:",
                err
            );

        }

        finally {

            setLoading(false);

            setRefreshing(false);

        }

    };


    /* =====================================================
       PAYMENT STATS
    ===================================================== */

    const paymentStats = useMemo(() => {

        const pending =
            appointments.filter(
                item =>
                    item.paymentStatus ===
                    "PENDING"
            ).length;


        const paid =
            appointments.filter(
                item =>
                    item.paymentStatus ===
                    "PAID"
            ).length;


        const revenue =
            appointments.reduce(
                (
                    total,
                    item
                ) => {

                    if (
                        item.paymentStatus ===
                        "PAID"
                    ) {

                        return (
                            total +
                            Number(
                                item.paymentAmount ||
                                item.appointmentFee ||
                                0
                            )
                        );

                    }

                    return total;

                },
                0
            );


        return {

            pending,

            paid,

            revenue

        };

    }, [
        appointments
    ]);


    /* =====================================================
       DOCTOR STATUS
    ===================================================== */

    const availableDoctors =
        doctors.filter(
            doctor =>
                doctor.consultationStatus ===
                "AVAILABLE"
        ).length;


    const busyDoctors =
        doctors.filter(
            doctor =>
                doctor.consultationStatus ===
                "BUSY"
        ).length;


    const onLeaveDoctors =
        doctors.filter(
            doctor =>
                doctor.consultationStatus ===
                "ON_LEAVE"
        ).length;


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="
                min-h-[500px]
                flex
                items-center
                justify-center
            ">

                <div className="
                    text-center
                ">

                    <div className="
                        w-10
                        h-10
                        border-4
                        border-blue-200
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


    return (

        <div className="
            space-y-7
        ">


            {/* =================================================
               HEADER
            ================================================= */}

            <div className="
                flex
                flex-col
                sm:flex-row
                sm:items-center
                sm:justify-between
                gap-4
            ">

                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                        text-gray-900
                    ">

                        Dashboard

                    </h1>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        Minavi Health Care

                    </p>

                </div>


                <button

                    type="button"

                    onClick={() =>
                        loadDashboard(false)
                    }

                    disabled={
                        refreshing
                    }

                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        px-4
                        py-2.5
                        bg-white
                        border
                        rounded-xl
                        text-gray-700
                        hover:bg-gray-50
                        disabled:opacity-50
                    "
                >

                    <RefreshCw

                        size={17}

                        className={
                            refreshing
                                ? "animate-spin"
                                : ""
                        }

                    />

                    Refresh

                </button>

            </div>


            {/* =================================================
               MAIN STAT CARDS
            ================================================= */}

            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                xl:grid-cols-6
                gap-4
            ">


                <Card

                    title="Appointments"

                    value={
                        stats.total || 0
                    }

                    icon={
                        <Calendar />
                    }

                    color="bg-blue-600"

                />


                <Card

                    title="Booked"

                    value={
                        stats.booked || 0
                    }

                    icon={
                        <Calendar />
                    }

                    color="bg-cyan-600"

                />


                <Card

                    title="Waiting"

                    value={
                        stats.waiting || 0
                    }

                    icon={
                        <Clock />
                    }

                    color="bg-yellow-500"

                />


                <Card

                    title="Consultation"

                    value={
                        stats.consultation || 0
                    }

                    icon={
                        <Stethoscope />
                    }

                    color="bg-purple-600"

                />


                <Card

                    title="Completed"

                    value={
                        stats.completed || 0
                    }

                    icon={
                        <UserCheck />
                    }

                    color="bg-green-600"

                />


                <Card

                    title="Doctors"

                    value={
                        doctors.length
                    }

                    icon={
                        <Users />
                    }

                    color="bg-pink-600"

                />

            </div>


            {/* =================================================
               FINANCIAL / PAYMENT SUMMARY
            ================================================= */}

            <div className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-4
            ">


                <SummaryCard

                    title="Today's Revenue"

                    value={

                        `₹${paymentStats.revenue.toLocaleString(
                            "en-IN"
                        )}`

                    }

                    subtitle="Verified payments"

                    icon={
                        <IndianRupee />
                    }

                    iconClass="
                        bg-green-100
                        text-green-600
                    "

                />


                <SummaryCard

                    title="Pending Payments"

                    value={
                        paymentStats.pending
                    }

                    subtitle="Require verification"

                    icon={
                        <CreditCard />
                    }

                    iconClass="
                        bg-yellow-100
                        text-yellow-600
                    "

                    link="/payments"

                />


                <SummaryCard

                    title="Paid Appointments"

                    value={
                        paymentStats.paid
                    }

                    subtitle="Today's verified payments"

                    icon={
                        <CheckCircle2 />
                    }

                    iconClass="
                        bg-blue-100
                        text-blue-600
                    "

                />

            </div>


            {/* =================================================
               MAIN CONTENT
            ================================================= */}

            <div className="
                grid
                grid-cols-1
                xl:grid-cols-3
                gap-6
            ">


                {/* =================================================
                   TODAY'S QUEUE
                ================================================= */}

                <div className="
                    xl:col-span-2
                    bg-white
                    rounded-2xl
                    border
                    shadow-sm
                    overflow-hidden
                ">


                    <div className="
                        flex
                        justify-between
                        items-center
                        p-5
                        border-b
                    ">

                        <div>

                            <h3 className="
                                font-bold
                                text-gray-900
                            ">

                                Today's Queue

                            </h3>


                            <p className="
                                text-sm
                                text-gray-500
                                mt-1
                            ">

                                {appointments.length}
                                {" "}
                                appointments today

                            </p>

                        </div>


                        <Link

                            to="/appointments"

                            className="
                                inline-flex
                                items-center
                                gap-1
                                text-blue-600
                                text-sm
                                font-medium
                            "
                        >

                            View All

                            <ArrowRight
                                size={15}
                            />

                        </Link>

                    </div>


                    <div className="
                        overflow-x-auto
                    ">

                        <table className="
                            w-full
                            min-w-[700px]
                        ">

                            <thead>

                                <tr className="
                                    bg-slate-50
                                    text-sm
                                    text-gray-500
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

                                        Doctor

                                    </th>


                                    <th className="
                                        text-left
                                    ">

                                        Time

                                    </th>


                                    <th className="
                                        text-left
                                    ">

                                        Payment

                                    </th>


                                    <th className="
                                        text-left
                                    ">

                                        Status

                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {
                                    appointments.length ===
                                    0

                                        ? (

                                            <tr>

                                                <td

                                                    colSpan={
                                                        6
                                                    }

                                                    className="
                                                        text-center
                                                        p-12
                                                        text-gray-500
                                                    "
                                                >

                                                    No appointments
                                                    today.

                                                </td>

                                            </tr>

                                        )

                                        :

                                        appointments.map(
                                            item => (

                                                <tr

                                                    key={
                                                        item._id
                                                    }

                                                    className="
                                                        border-t
                                                        hover:bg-slate-50
                                                    "
                                                >

                                                    <td className="
                                                        p-4
                                                    ">

                                                        <span className="
                                                            font-bold
                                                            text-blue-600
                                                        ">

                                                            #

                                                            {
                                                                item.tokenNumber ??
                                                                "—"
                                                            }

                                                        </span>

                                                    </td>


                                                    <td>

                                                        <div className="
                                                            flex
                                                            items-center
                                                            gap-2
                                                        ">

                                                            <div className="
                                                                w-8
                                                                h-8
                                                                rounded-full
                                                                bg-blue-100
                                                                flex
                                                                items-center
                                                                justify-center
                                                                text-blue-600
                                                            ">

                                                                <UserRound
                                                                    size={
                                                                        16
                                                                    }
                                                                />

                                                            </div>


                                                            <div>

                                                                <p className="
                                                                    font-medium
                                                                    text-gray-900
                                                                ">

                                                                    {
                                                                        item.patient?.firstName
                                                                    }{" "}

                                                                    {
                                                                        item.patient?.lastName
                                                                    }

                                                                </p>


                                                                <p className="
                                                                    text-xs
                                                                    text-gray-500
                                                                ">

                                                                    {
                                                                        item.patient?.patientId ||
                                                                        "Patient"
                                                                    }

                                                                </p>

                                                            </div>

                                                        </div>

                                                    </td>


                                                    <td>

                                                        <p className="
                                                            font-medium
                                                        ">

                                                            Dr.{" "}

                                                            {
                                                                item.doctor?.firstName
                                                            }{" "}

                                                            {
                                                                item.doctor?.lastName
                                                            }

                                                        </p>

                                                    </td>


                                                    <td>

                                                        <span className="
                                                            text-sm
                                                        ">

                                                            {
                                                                item.appointmentTime ||
                                                                "—"
                                                            }

                                                        </span>

                                                    </td>


                                                    <td>

                                                        {
                                                            item.paymentStatus ===
                                                            "PAID"

                                                                ? (

                                                                    <span className="
                                                                        text-xs
                                                                        font-semibold
                                                                        text-green-700
                                                                        bg-green-100
                                                                        px-2.5
                                                                        py-1
                                                                        rounded-full
                                                                    ">

                                                                        Paid

                                                                    </span>

                                                                )

                                                                : (

                                                                    <span className="
                                                                        text-xs
                                                                        font-semibold
                                                                        text-yellow-700
                                                                        bg-yellow-100
                                                                        px-2.5
                                                                        py-1
                                                                        rounded-full
                                                                    ">

                                                                        Pending

                                                                    </span>

                                                                )
                                                        }

                                                    </td>


                                                    <td>

                                                        <StatusBadge

                                                            status={
                                                                item.status ||
                                                                "BOOKED"
                                                            }

                                                        />

                                                    </td>

                                                </tr>

                                            )
                                        )

                                }

                            </tbody>

                        </table>

                    </div>

                </div>


                {/* =================================================
                   DOCTORS
                ================================================= */}

                <div className="
                    bg-white
                    rounded-2xl
                    border
                    shadow-sm
                    overflow-hidden
                ">


                    <div className="
                        flex
                        justify-between
                        items-center
                        p-5
                        border-b
                    ">

                        <div>

                            <h3 className="
                                font-bold
                                text-gray-900
                            ">

                                Doctors

                            </h3>


                            <p className="
                                text-sm
                                text-gray-500
                                mt-1
                            ">

                                Availability today

                            </p>

                        </div>


                        <Link

                            to="/doctors"

                            className="
                                text-blue-600
                                text-sm
                                font-medium
                            "
                        >

                            View All

                        </Link>

                    </div>


                    {/* Doctor Summary */}

                    <div className="
                        grid
                        grid-cols-3
                        border-b
                    ">


                        <DoctorMiniStat

                            label="Available"

                            value={
                                availableDoctors
                            }

                            className="
                                text-green-600
                            "

                        />


                        <DoctorMiniStat

                            label="Busy"

                            value={
                                busyDoctors
                            }

                            className="
                                text-yellow-600
                            "

                        />


                        <DoctorMiniStat

                            label="Leave"

                            value={
                                onLeaveDoctors
                            }

                            className="
                                text-red-600
                            "

                        />

                    </div>


                    <div className="
                        divide-y
                        max-h-[420px]
                        overflow-y-auto
                    ">

                        {
                            doctors.length ===
                            0

                                ? (

                                    <div className="
                                        p-10
                                        text-center
                                        text-gray-500
                                    ">

                                        No doctors found.

                                    </div>

                                )

                                :

                                doctors.map(
                                    doctor => (

                                        <div

                                            key={
                                                doctor._id
                                            }

                                            className="
                                                flex
                                                items-center
                                                justify-between
                                                p-4
                                                hover:bg-slate-50
                                            "
                                        >

                                            <div className="
                                                flex
                                                items-center
                                                gap-3
                                            ">

                                                <div className="
                                                    w-10
                                                    h-10
                                                    rounded-full
                                                    bg-blue-100
                                                    flex
                                                    items-center
                                                    justify-center
                                                    text-blue-600
                                                ">

                                                    <Stethoscope
                                                        size={
                                                            18
                                                        }
                                                    />

                                                </div>


                                                <div>

                                                    <h4 className="
                                                        font-medium
                                                        text-gray-900
                                                    ">

                                                        Dr.{" "}

                                                        {
                                                            doctor.firstName
                                                        }{" "}

                                                        {
                                                            doctor.lastName
                                                        }

                                                    </h4>


                                                    <p className="
                                                        text-xs
                                                        text-gray-500
                                                    ">

                                                        {
                                                            doctor.department ||
                                                            doctor.specialization ||
                                                            "Doctor"
                                                        }

                                                    </p>

                                                </div>

                                            </div>


                                            <DoctorStatus

                                                status={
                                                    doctor.consultationStatus
                                                }

                                            />

                                        </div>

                                    )
                                )
                        }

                    </div>

                </div>

            </div>


            {/* =================================================
               QUICK ACTIONS
            ================================================= */}

            <div>

                <h2 className="
                    text-lg
                    font-bold
                    text-gray-900
                    mb-4
                ">

                    Quick Actions

                </h2>


                <div className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    lg:grid-cols-4
                    gap-4
                ">


                    <QuickAction

                        title="Appointments"

                        description="
                            Manage today's appointments
                        "

                        icon={
                            <Calendar />
                        }

                        link="/appointments"

                        className="
                            bg-blue-50
                            text-blue-600
                        "

                    />


                    <QuickAction

                        title="Consultations"

                        description="
                            View completed consultations
                        "

                        icon={
                            <Stethoscope />
                        }

                        link="/consultations"

                        className="
                            bg-purple-50
                            text-purple-600
                        "

                    />


                    <QuickAction

                        title="Prescriptions"

                        description="
                            Manage patient prescriptions
                        "

                        icon={
                            <Activity />
                        }

                        link="/prescriptions"

                        className="
                            bg-green-50
                            text-green-600
                        "

                    />


                    <QuickAction

                        title="Payments"

                        description="
                            Verify pending UPI payments
                        "

                        icon={
                            <CreditCard />
                        }

                        link="/payments"

                        className="
                            bg-yellow-50
                            text-yellow-600
                        "

                    />

                </div>

            </div>


            {/* =================================================
               ALERT
            ================================================= */}

            {
                paymentStats.pending >
                0 && (

                    <div className="
                        flex
                        items-start
                        gap-3
                        bg-yellow-50
                        border
                        border-yellow-200
                        rounded-xl
                        p-4
                    ">

                        <AlertCircle

                            size={20}

                            className="
                                text-yellow-600
                                mt-0.5
                            "

                        />


                        <div>

                            <p className="
                                font-semibold
                                text-yellow-800
                            ">

                                Pending payment verification

                            </p>


                            <p className="
                                text-sm
                                text-yellow-700
                                mt-1
                            ">

                                {
                                    paymentStats.pending
                                }{" "}
                                today's payment(s) are
                                waiting for verification.

                                <Link

                                    to="/payments"

                                    className="
                                        ml-1
                                        underline
                                        font-semibold
                                    "
                                >

                                    Review payments

                                </Link>

                            </p>

                        </div>

                    </div>

                )
            }

        </div>

    );

};


/* =========================================================
   CARD
========================================================= */

function Card({

    title,

    value,

    icon,

    color

}: {

    title: string;

    value: string | number;

    icon: React.ReactNode;

    color: string;

}) {

    return (

        <div className="
            bg-white
            rounded-2xl
            border
            shadow-sm
            p-5
        ">

            <div className="
                flex
                justify-between
                items-start
            ">

                <div>

                    <p className="
                        text-sm
                        text-gray-500
                    ">

                        {
                            title
                        }

                    </p>


                    <h2 className="
                        text-3xl
                        font-bold
                        text-gray-900
                        mt-2
                    ">

                        {
                            value
                        }

                    </h2>

                </div>


                <div className={`
                    ${color}
                    text-white
                    p-3
                    rounded-xl
                `}>

                    {
                        icon
                    }

                </div>

            </div>

        </div>

    );

}


/* =========================================================
   SUMMARY CARD
========================================================= */

function SummaryCard({

    title,

    value,

    subtitle,

    icon,

    iconClass,

    link

}: {

    title: string;

    value: string | number;

    subtitle: string;

    icon: React.ReactNode;

    iconClass: string;

    link?: string;

}) {

    const content = (

        <div className="
            bg-white
            border
            rounded-2xl
            shadow-sm
            p-5
            h-full
        ">

            <div className="
                flex
                justify-between
                items-start
            ">

                <div>

                    <p className="
                        text-sm
                        text-gray-500
                    ">

                        {
                            title
                        }

                    </p>


                    <h3 className="
                        text-2xl
                        font-bold
                        text-gray-900
                        mt-1
                    ">

                        {
                            value
                        }

                    </h3>


                    <p className="
                        text-xs
                        text-gray-500
                        mt-1
                    ">

                        {
                            subtitle
                        }

                    </p>

                </div>


                <div className={`
                    p-3
                    rounded-xl
                    ${iconClass}
                `}>

                    {
                        icon
                    }

                </div>

            </div>

        </div>

    );


    if (link) {

        return (

            <Link
                to={link}
                className="
                    block
                    hover:-translate-y-0.5
                    transition
                "
            >

                {
                    content
                }

            </Link>

        );

    }


    return content;

}


/* =========================================================
   DOCTOR MINI STAT
========================================================= */

function DoctorMiniStat({

    label,

    value,

    className

}: {

    label: string;

    value: number;

    className: string;

}) {

    return (

        <div className="
            text-center
            p-3
        ">

            <p className={`
                text-xl
                font-bold
                ${className}
            `}>

                {
                    value
                }

            </p>


            <p className="
                text-xs
                text-gray-500
                mt-1
            ">

                {
                    label
                }

            </p>

        </div>

    );

}


/* =========================================================
   STATUS BADGE
========================================================= */

function StatusBadge({

    status

}: {

    status: string;

}) {

    const styles: Record<
        string,
        string
    > = {

        BOOKED:
            "bg-blue-100 text-blue-700",

        CONFIRMED:
            "bg-cyan-100 text-cyan-700",

        CHECKED_IN:
            "bg-indigo-100 text-indigo-700",

        WAITING:
            "bg-yellow-100 text-yellow-700",

        IN_CONSULTATION:
            "bg-purple-100 text-purple-700",

        COMPLETED:
            "bg-green-100 text-green-700",

        CANCELLED:
            "bg-red-100 text-red-700",

        NO_SHOW:
            "bg-gray-100 text-gray-700",

        POSTPONED:
            "bg-orange-100 text-orange-700",

        RESCHEDULED:
            "bg-pink-100 text-pink-700"

    };


    return (

        <span className={`
            inline-flex
            px-2.5
            py-1
            rounded-full
            text-xs
            font-semibold
            ${
                styles[
                    status
                ] ||
                "bg-gray-100 text-gray-700"
            }
        `}>

            {
                status
                    .replace(
                        /_/g,
                        " "
                    )
            }

        </span>

    );

}


/* =========================================================
   DOCTOR STATUS
========================================================= */

function DoctorStatus({

    status

}: {

    status?: string;

}) {

    const normalized =
        status ||
        "UNKNOWN";


    let className =
        "bg-gray-100 text-gray-700";


    if (
        normalized ===
        "AVAILABLE"
    ) {

        className =
            "bg-green-100 text-green-700";

    }

    else if (
        normalized ===
        "BUSY"
    ) {

        className =
            "bg-yellow-100 text-yellow-700";

    }

    else if (
        normalized ===
        "ON_LEAVE"
    ) {

        className =
            "bg-red-100 text-red-700";

    }


    return (

        <span className={`
            px-2.5
            py-1
            rounded-full
            text-xs
            font-semibold
            whitespace-nowrap
            ${className}
        `}>

            {
                normalized
                    .replace(
                        /_/g,
                        " "
                    )
            }

        </span>

    );

}


/* =========================================================
   QUICK ACTION
========================================================= */

function QuickAction({

    title,

    description,

    icon,

    link,

    className

}: {

    title: string;

    description: string;

    icon: React.ReactNode;

    link: string;

    className: string;

}) {

    return (

        <Link

            to={link}

            className="
                bg-white
                border
                rounded-2xl
                p-5
                shadow-sm
                hover:shadow-md
                transition
                group
            "
        >

            <div className="
                flex
                items-center
                gap-4
            ">

                <div className={`
                    p-3
                    rounded-xl
                    ${className}
                `}>

                    {
                        icon
                    }

                </div>


                <div className="
                    flex-1
                ">

                    <h3 className="
                        font-semibold
                        text-gray-900
                    ">

                        {
                            title
                        }

                    </h3>


                    <p className="
                        text-xs
                        text-gray-500
                        mt-1
                    ">

                        {
                            description
                        }

                    </p>

                </div>


                <ArrowRight

                    size={18}

                    className="
                        text-gray-400
                        group-hover:text-blue-600
                        transition
                    "

                />

            </div>

        </Link>

    );

}


export default Dashboard;