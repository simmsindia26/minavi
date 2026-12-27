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
        <div className="space-y-6 pb-8">
            {/* Page heading */}
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 px-6 py-7 text-white shadow-xl shadow-blue-950/10 sm:px-8">
                <div className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -right-2 -top-10 h-40 w-40 rounded-full border border-white/10" />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100">
                            <CalendarDays size={13} />
                            Doctor workspace
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">All Appointments</h1>
                        <p className="mt-2 max-w-xl text-sm text-blue-100/75">
                            Review and manage your patient appointment records in one place.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => loadAppointments(false)}
                        disabled={refreshing}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white shadow-sm backdrop-blur transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
                        {refreshing ? "Refreshing..." : "Refresh records"}
                    </button>
                </div>
            </section>

            {/* Summary cards */}
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                <SummaryCard title="Total appointments" value={appointments.length} tone="blue" />
                <SummaryCard title="Waiting" value={appointments.filter(x => x.status === "WAITING").length} tone="amber" />
                <SummaryCard title="In consultation" value={appointments.filter(x => x.status === "IN_CONSULTATION").length} tone="violet" />
                <SummaryCard title="Completed" value={appointments.filter(x => x.status === "COMPLETED").length} tone="emerald" />
                <SummaryCard title="Cancelled" value={appointments.filter(x => x.status === "CANCELLED").length} tone="rose" />
            </section>

            {/* Filters */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:px-6">
                    <h2 className="text-sm font-bold text-slate-900">Find appointments</h2>
                    <p className="text-xs text-slate-500">Search patient records or narrow the list by date and status.</p>
                </div>
                <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
                    <div className="relative sm:col-span-2">
                        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search patient, ID, mobile or appointment no."
                            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />
                    </div>
                    <select
                        value={dateFilter}
                        onChange={(e) => setDateFilter(e.target.value)}
                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                        <option value="ALL">All dates</option>
                        <option value="TODAY">Today</option>
                        <option value="UPCOMING">Upcoming</option>
                        <option value="PAST">Past</option>
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                    >
                        <option value="ALL">All statuses</option>
                        <option value="WAITING">Waiting</option>
                        <option value="IN_CONSULTATION">In consultation</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="CANCELLED">Cancelled</option>
                        <option value="POSTPONED">Postponed</option>
                        <option value="RESCHEDULED">Rescheduled</option>
                    </select>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3 sm:px-6">
                    <p className="text-xs text-slate-500">
                        Showing <span className="font-semibold text-slate-700">{filteredAppointments.length}</span> matching appointment{filteredAppointments.length === 1 ? "" : "s"}
                    </p>
                    {(search || statusFilter !== "ALL" || dateFilter !== "ALL") && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setStatusFilter("ALL");
                                setDateFilter("ALL");
                            }}
                            className="text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                        >
                            Clear filters
                        </button>
                    )}
                </div>
            </section>

            {/* Appointment table */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
                <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <h2 className="text-sm font-bold text-slate-900">Appointment records</h2>
                        <p className="mt-1 text-xs text-slate-500">Patient, schedule and consultation status.</p>
                    </div>
                    <span className="inline-flex w-fit items-center rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {filteredAppointments.length} records
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px] border-collapse text-left">
                        <thead>
                            <tr className="bg-slate-50">
                                {["Appointment date", "Token", "Patient", "Type", "Time", "Status", "Action"].map((heading) => (
                                    <th key={heading} className="whitespace-nowrap px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-500">
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {paginatedAppointments.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-5 py-16 text-center">
                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                            <CalendarDays size={25} />
                                        </div>
                                        <p className="mt-4 text-sm font-semibold text-slate-700">No appointments found</p>
                                        <p className="mt-1 text-xs text-slate-400">Try changing your search or filters.</p>
                                    </td>
                                </tr>
                            ) : (
                                paginatedAppointments.map((item) => (
                                    <tr key={item._id} className="group transition-colors hover:bg-blue-50/40">
                                        <td className="whitespace-nowrap px-5 py-4">
                                            <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
                                                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                                    <CalendarDays size={15} />
                                                </span>
                                                {formatDate(item.appointmentDate)}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="inline-flex rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700">
                                                #{item.tokenNumber ?? "-"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 text-xs font-bold text-blue-700">
                                                    {getPatientName(item.patient).charAt(0).toUpperCase()}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="whitespace-nowrap text-sm font-semibold text-slate-800">
                                                        {getPatientName(item.patient)}
                                                    </p>
                                                    <p className="mt-0.5 text-[11px] text-slate-400">
                                                        {item.patient?.patientId || "No patient ID"}
                                                        {item.patient?.mobile ? ` · ${item.patient.mobile}` : ""}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-sm text-slate-600">{item.consultationType || "-"}</span>
                                        </td>
                                        <td className="whitespace-nowrap px-5 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Clock size={15} className="text-slate-400" />
                                                {item.appointmentTime || item.slot || "-"}
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusClass(item.status)}`}>
                                                {item.status?.replace(/_/g, " ") || "-"}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <Link
                                                to={`/doctor/appointments/${item._id}`}
                                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                            >
                                                <Eye size={15} />
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {filteredAppointments.length > pageSize && (
                    <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                        <p className="text-xs text-slate-500">
                            Showing <span className="font-semibold text-slate-700">{(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filteredAppointments.length)}</span> of <span className="font-semibold text-slate-700">{filteredAppointments.length}</span>
                        </p>
                        <div className="flex items-center gap-2 self-end sm:self-auto">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(page => Math.max(1, page - 1))}
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                                aria-label="Previous page"
                            >
                                <ChevronLeft size={17} />
                            </button>
                            <span className="min-w-[76px] text-center text-xs font-semibold text-slate-600">
                                Page {currentPage} / {totalPages}
                            </span>
                            <button
                                type="button"
                                disabled={currentPage >= totalPages}
                                onClick={() => setCurrentPage(page => Math.min(totalPages, page + 1))}
                                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                                aria-label="Next page"
                            >
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};


/* =========================================================
   SUMMARY CARD
========================================================= */

const SummaryCard = ({
    title,
    value,
    tone = "blue",
}: {
    title: string;
    value: number;
    tone?: "blue" | "amber" | "violet" | "emerald" | "rose";
}) => {
    const styles = {
        blue: "bg-blue-50 text-blue-700 ring-blue-100",
        amber: "bg-amber-50 text-amber-700 ring-amber-100",
        violet: "bg-violet-50 text-violet-700 ring-violet-100",
        emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
        rose: "bg-rose-50 text-rose-700 ring-rose-100",
    };

    return (
        <div className="group rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5">
            <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold leading-5 text-slate-500">{title}</p>
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ring-4 ${styles[tone]}`} />
            </div>
            <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{value}</p>
            <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">Appointments</p>
        </div>
    );
};


export default AllAppointments;