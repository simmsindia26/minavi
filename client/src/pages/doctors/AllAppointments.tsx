import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    Clock,
    Search,
    Eye,
    RefreshCw,
    User,
    ChevronLeft,
    ChevronRight
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";


/* =========================================================
   TYPES
========================================================= */

interface Patient {
    _id?: string;
    patientId?: string;
    firstName?: string;
    lastName?: string;
    age?: number;
    gender?: string;
    mobile?: string;
    bloodGroup?: string;
}

interface Appointment {
    _id: string;

    appointmentNumber?: string;

    tokenNumber?: number;

    patient?: Patient;

    department?: string;

    appointmentDate?: string;

    appointmentTime?: string;

    slot?: string;

    consultationType?: string;

    priority?: string;

    status?: string;

    source?: string;

    paymentStatus?: string;

    reason?: string;

    remarks?: string;

    cancellationReason?: string;

    postponedReason?: string;

    rescheduledReason?: string;

    createdAt?: string;

    updatedAt?: string;
}


/* =========================================================
   HELPERS
========================================================= */

const getPatientName = (
    patient?: Patient
) => {

    if (!patient) {
        return "Unknown Patient";
    }

    const name = [
        patient.firstName,
        patient.lastName
    ]
        .filter(Boolean)
        .join(" ");

    return name || "Unknown Patient";
};


const formatDate = (
    date?: string
) => {

    if (!date) {
        return "-";
    }

    const value =
        new Date(date);

    if (
        Number.isNaN(
            value.getTime()
        )
    ) {
        return "-";
    }

    return value.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
};


/* =========================================================
   STATUS COLORS
========================================================= */

const getStatusClass = (
    status?: string
) => {

    switch (status) {

        case "WAITING":
            return "bg-yellow-100 text-yellow-700";

        case "IN_CONSULTATION":
            return "bg-purple-100 text-purple-700";

        case "COMPLETED":
            return "bg-green-100 text-green-700";

        case "CANCELLED":
            return "bg-red-100 text-red-700";

        case "POSTPONED":
            return "bg-orange-100 text-orange-700";

        case "RESCHEDULED":
            return "bg-blue-100 text-blue-700";

        case "CONFIRMED":
            return "bg-blue-100 text-blue-700";

        default:
            return "bg-gray-100 text-gray-700";
    }

};


/* =========================================================
   COMPONENT
========================================================= */

const AllAppointments = () => {

    const [
        appointments,
        setAppointments
    ] = useState<Appointment[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        refreshing,
        setRefreshing
    ] = useState(false);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        statusFilter,
        setStatusFilter
    ] = useState("ALL");


    const [
        dateFilter,
        setDateFilter
    ] = useState("ALL");


    const [
        currentPage,
        setCurrentPage
    ] = useState(1);


    const pageSize = 10;


    /* =====================================================
       LOAD ALL APPOINTMENTS
    ===================================================== */

    const loadAppointments = async (
        initial = true
    ) => {

        try {

            if (initial) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }


            const response =
                await api.get(
                    "/doctor/appointments/all"
                );


            const data =
                response.data?.data;


            if (
                Array.isArray(data)
            ) {

                setAppointments(data);

            } else {

                setAppointments([]);

            }

        }

        catch (error: any) {

            console.error(
                "All appointments error:",
                error
            );

            toast.error(
                error?.response?.data?.message ||
                "Unable to load appointments"
            );

        }

        finally {

            setLoading(false);

            setRefreshing(false);

        }

    };


    useEffect(() => {

        loadAppointments();

    }, []);


    /* =====================================================
       FILTER
    ===================================================== */

    const filteredAppointments =
        useMemo(() => {

            let result =
                [...appointments];


            /* SEARCH */

            if (
                search.trim()
            ) {

                const query =
                    search
                        .toLowerCase()
                        .trim();


                result =
                    result.filter(
                        (item) => {

                            const patientName =
                                getPatientName(
                                    item.patient
                                ).toLowerCase();


                            return (

                                patientName.includes(
                                    query
                                ) ||

                                (
                                    item.patient
                                        ?.patientId ||
                                    ""
                                )
                                    .toLowerCase()
                                    .includes(
                                        query
                                    ) ||

                                (
                                    item.appointmentNumber ||
                                    ""
                                )
                                    .toLowerCase()
                                    .includes(
                                        query
                                    ) ||

                                (
                                    item.patient
                                        ?.mobile ||
                                    ""
                                ).includes(
                                    query
                                )

                            );

                        }
                    );

            }


            /* STATUS */

            if (
                statusFilter !== "ALL"
            ) {

                result =
                    result.filter(
                        item =>
                            item.status ===
                            statusFilter
                    );

            }


            /* DATE */

            if (
                dateFilter !== "ALL"
            ) {

                const now =
                    new Date();


                result =
                    result.filter(
                        item => {

                            if (
                                !item.appointmentDate
                            ) {
                                return false;
                            }


                            const date =
                                new Date(
                                    item.appointmentDate
                                );


                            if (
                                dateFilter ===
                                "TODAY"
                            ) {

                                return (
                                    date.getDate() ===
                                    now.getDate() &&

                                    date.getMonth() ===
                                    now.getMonth() &&

                                    date.getFullYear() ===
                                    now.getFullYear()
                                );

                            }


                            if (
                                dateFilter ===
                                "UPCOMING"
                            ) {

                                return (
                                    date >=
                                    new Date(
                                        now.setHours(
                                            0,
                                            0,
                                            0,
                                            0
                                        )
                                    )
                                );

                            }


                            if (
                                dateFilter ===
                                "PAST"
                            ) {

                                return (
                                    date <
                                    new Date()
                                );

                            }


                            return true;

                        }
                    );

            }


            return result;

        }, [
            appointments,
            search,
            statusFilter,
            dateFilter
        ]);


    /* =====================================================
       PAGINATION
    ===================================================== */

    const totalPages =
        Math.max(
            1,
            Math.ceil(
                filteredAppointments.length /
                pageSize
            )
        );


    const paginatedAppointments =
        filteredAppointments.slice(
            (currentPage - 1) *
                pageSize,

            currentPage *
                pageSize
        );


    useEffect(() => {

        setCurrentPage(1);

    }, [
        search,
        statusFilter,
        dateFilter
    ]);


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

                        Loading appointments...

                    </p>

                </div>

            </div>

        );

    }


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-6">


            {/* =================================================
               HEADER
            ================================================= */}

            <div className="
                flex
                flex-col
                md:flex-row
                md:items-center
                md:justify-between
                gap-4
            ">

                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                        text-gray-900
                    ">

                        All Appointments

                    </h1>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        View all your patient appointments

                    </p>

                </div>


                <button
                    type="button"
                    onClick={() =>
                        loadAppointments(false)
                    }
                    disabled={refreshing}
                    className="
                        inline-flex
                        items-center
                        justify-center
                        gap-2
                        px-4
                        py-2.5
                        rounded-lg
                        bg-white
                        border
                        border-gray-200
                        hover:bg-gray-50
                        text-gray-700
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
               SUMMARY
            ================================================= */}

            <div className="
                grid
                grid-cols-2
                md:grid-cols-5
                gap-4
            ">

                <SummaryCard
                    title="Total"
                    value={
                        appointments.length
                    }
                />

                <SummaryCard
                    title="Waiting"
                    value={
                        appointments.filter(
                            x =>
                                x.status ===
                                "WAITING"
                        ).length
                    }
                />

                <SummaryCard
                    title="In Consultation"
                    value={
                        appointments.filter(
                            x =>
                                x.status ===
                                "IN_CONSULTATION"
                        ).length
                    }
                />

                <SummaryCard
                    title="Completed"
                    value={
                        appointments.filter(
                            x =>
                                x.status ===
                                "COMPLETED"
                        ).length
                    }
                />

                <SummaryCard
                    title="Cancelled"
                    value={
                        appointments.filter(
                            x =>
                                x.status ===
                                "CANCELLED"
                        ).length
                    }
                />

            </div>


            {/* =================================================
               FILTERS
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                border
                border-gray-100
                shadow-sm
                p-4
            ">

                <div className="
                    grid
                    grid-cols-1
                    md:grid-cols-4
                    gap-4
                ">


                    {/* SEARCH */}

                    <div className="
                        relative
                        md:col-span-2
                    ">

                        <Search
                            size={18}
                            className="
                                absolute
                                left-3
                                top-1/2
                                -translate-y-1/2
                                text-gray-400
                            "
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            placeholder="
                                Search patient, ID, mobile or appointment no.
                            "
                            className="
                                w-full
                                pl-10
                                pr-4
                                py-2.5
                                border
                                border-gray-200
                                rounded-lg
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                            "
                        />

                    </div>


                    {/* DATE */}

                    <select
                        value={dateFilter}
                        onChange={(e) =>
                            setDateFilter(
                                e.target.value
                            )
                        }
                        className="
                            px-4
                            py-2.5
                            border
                            border-gray-200
                            rounded-lg
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    >

                        <option value="ALL">
                            All Dates
                        </option>

                        <option value="TODAY">
                            Today
                        </option>

                        <option value="UPCOMING">
                            Upcoming
                        </option>

                        <option value="PAST">
                            Past
                        </option>

                    </select>


                    {/* STATUS */}

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(
                                e.target.value
                            )
                        }
                        className="
                            px-4
                            py-2.5
                            border
                            border-gray-200
                            rounded-lg
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    >

                        <option value="ALL">
                            All Status
                        </option>

                        <option value="WAITING">
                            Waiting
                        </option>

                        <option value="IN_CONSULTATION">
                            In Consultation
                        </option>

                        <option value="COMPLETED">
                            Completed
                        </option>

                        <option value="CONFIRMED">
                            Confirmed
                        </option>

                        <option value="CANCELLED">
                            Cancelled
                        </option>

                        <option value="POSTPONED">
                            Postponed
                        </option>

                        <option value="RESCHEDULED">
                            Rescheduled
                        </option>

                    </select>

                </div>

            </div>


            {/* =================================================
               TABLE
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                border
                border-gray-100
                shadow-sm
                overflow-hidden
            ">

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="
                            bg-slate-100
                        ">

                            <tr>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Date
                                </th>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Token
                                </th>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Patient
                                </th>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Type
                                </th>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Time
                                </th>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Status
                                </th>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                ">
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {
                                paginatedAppointments.length ===
                                0 ? (

                                    <tr>

                                        <td
                                            colSpan={7}
                                            className="
                                                p-12
                                                text-center
                                            "
                                        >

                                            <CalendarDays
                                                size={42}
                                                className="
                                                    mx-auto
                                                    text-gray-300
                                                "
                                            />

                                            <p className="
                                                mt-4
                                                font-medium
                                                text-gray-700
                                            ">

                                                No appointments found

                                            </p>

                                            <p className="
                                                text-sm
                                                text-gray-500
                                                mt-1
                                            ">

                                                Try changing your
                                                filters.

                                            </p>

                                        </td>

                                    </tr>

                                ) : (

                                    paginatedAppointments.map(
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


                                                {/* DATE */}

                                                <td className="p-4">

                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    ">

                                                        <CalendarDays
                                                            size={16}
                                                            className="
                                                                text-blue-600
                                                            "
                                                        />

                                                        <span>
                                                            {
                                                                formatDate(
                                                                    item.appointmentDate
                                                                )
                                                            }
                                                        </span>

                                                    </div>

                                                </td>


                                                {/* TOKEN */}

                                                <td className="p-4">

                                                    <span className="
                                                        font-semibold
                                                    ">

                                                        #
                                                        {
                                                            item.tokenNumber ??
                                                            "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* PATIENT */}

                                                <td className="p-4">

                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-3
                                                    ">

                                                        <div className="
                                                            w-9
                                                            h-9
                                                            rounded-full
                                                            bg-blue-50
                                                            text-blue-600
                                                            flex
                                                            items-center
                                                            justify-center
                                                        ">

                                                            <User
                                                                size={17}
                                                            />

                                                        </div>


                                                        <div>

                                                            <p className="
                                                                font-medium
                                                                text-gray-800
                                                            ">

                                                                {
                                                                    getPatientName(
                                                                        item.patient
                                                                    )
                                                                }

                                                            </p>


                                                            <p className="
                                                                text-xs
                                                                text-gray-400
                                                            ">

                                                                {
                                                                    item.patient
                                                                        ?.patientId ||
                                                                    "-"
                                                                }

                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* TYPE */}

                                                <td className="p-4">

                                                    <span className="
                                                        text-sm
                                                    ">

                                                        {
                                                            item.consultationType ||
                                                            "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* TIME */}

                                                <td className="p-4">

                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    ">

                                                        <Clock
                                                            size={15}
                                                            className="
                                                                text-gray-400
                                                            "
                                                        />

                                                        {
                                                            item.appointmentTime ||
                                                            item.slot ||
                                                            "-"
                                                        }

                                                    </div>

                                                </td>


                                                {/* STATUS */}

                                                <td className="p-4">

                                                    <span className={`
                                                        inline-flex
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        text-xs
                                                        font-medium
                                                        ${getStatusClass(
                                                            item.status
                                                        )}
                                                    `}>

                                                        {
                                                            item.status ||
                                                            "-"
                                                        }

                                                    </span>

                                                </td>


                                                {/* ACTION */}

                                                <td className="p-4">

                                                    <Link
                                                        to={
                                                            `/doctor/appointments/${item._id}`
                                                        }
                                                        className="
                                                            inline-flex
                                                            items-center
                                                            gap-2
                                                            px-3
                                                            py-2
                                                            rounded-lg
                                                            bg-gray-100
                                                            hover:bg-gray-200
                                                            text-gray-700
                                                            text-sm
                                                            font-medium
                                                        "
                                                    >

                                                        <Eye
                                                            size={16}
                                                        />

                                                        View

                                                    </Link>

                                                </td>

                                            </tr>

                                        )
                                    )

                                )
                            }

                        </tbody>

                    </table>

                </div>


                {/* =================================================
                   PAGINATION
                ================================================= */}

                {
                    filteredAppointments.length >
                    pageSize && (

                        <div className="
                            px-5
                            py-4
                            border-t
                            flex
                            items-center
                            justify-between
                        ">

                            <p className="
                                text-sm
                                text-gray-500
                            ">

                                Showing{" "}

                                {
                                    (
                                        (currentPage - 1) *
                                        pageSize
                                    ) + 1
                                }

                                {" - "}

                                {
                                    Math.min(
                                        currentPage *
                                            pageSize,
                                        filteredAppointments.length
                                    )
                                }

                                {" of "}

                                {
                                    filteredAppointments.length
                                }

                            </p>


                            <div className="
                                flex
                                items-center
                                gap-2
                            ">

                                <button
                                    type="button"
                                    disabled={
                                        currentPage === 1
                                    }
                                    onClick={() =>
                                        setCurrentPage(
                                            page =>
                                                Math.max(
                                                    1,
                                                    page - 1
                                                )
                                        )
                                    }
                                    className="
                                        p-2
                                        rounded-lg
                                        border
                                        disabled:opacity-40
                                    "
                                >

                                    <ChevronLeft
                                        size={18}
                                    />

                                </button>


                                <span className="
                                    text-sm
                                    px-3
                                ">

                                    {currentPage}
                                    {" / "}
                                    {totalPages}

                                </span>


                                <button
                                    type="button"
                                    disabled={
                                        currentPage >=
                                        totalPages
                                    }
                                    onClick={() =>
                                        setCurrentPage(
                                            page =>
                                                Math.min(
                                                    totalPages,
                                                    page + 1
                                                )
                                        )
                                    }
                                    className="
                                        p-2
                                        rounded-lg
                                        border
                                        disabled:opacity-40
                                    "
                                >

                                    <ChevronRight
                                        size={18}
                                    />

                                </button>

                            </div>

                        </div>

                    )
                }

            </div>

        </div>

    );

};


/* =========================================================
   SUMMARY CARD
========================================================= */

const SummaryCard = ({
    title,
    value
}: {
    title: string;
    value: number;
}) => {

    return (

        <div className="
            bg-white
            rounded-xl
            border
            border-gray-100
            shadow-sm
            p-4
        ">

            <p className="
                text-sm
                text-gray-500
            ">

                {title}

            </p>


            <p className="
                text-2xl
                font-bold
                mt-1
            ">

                {value}

            </p>

        </div>

    );

};


export default AllAppointments;