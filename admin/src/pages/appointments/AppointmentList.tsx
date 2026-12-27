
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

import {
    CalendarDays,
    Clock,
    UserRound,
    Stethoscope,
    RefreshCw,
    Search,
    CheckCircle2,
    XCircle,
    Play,
    LogIn,
    Hourglass,
    ClipboardList
} from "lucide-react";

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
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [processing, setProcessing] = useState<string | null>(null);

    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = async () => {
        try {
            setLoading(true);

            const res = await api.get("/appointments");

            setAppointments(res.data.data || []);
        } catch {
            toast.error("Unable to load appointments");
        } finally {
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
            setProcessing(id);

            await api.patch(
                `/appointments/${id}/${url}`,
                body
            );

            toast.success(message);

            await loadAppointments();
        } catch {
            toast.error("Action failed");
        } finally {
            setProcessing(null);
        }
    };

    const filteredAppointments = appointments.filter(item => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            item.patient?.firstName?.toLowerCase().includes(searchText) ||
            item.patient?.lastName?.toLowerCase().includes(searchText) ||
            item.patient?.patientId?.toLowerCase().includes(searchText) ||
            item.appointmentNumber?.toLowerCase().includes(searchText) ||
            String(item.tokenNumber).includes(searchText);

        const matchesFilter =
            filter === "ALL" || item.status === filter;

        return matchesSearch && matchesFilter;
    });

    const count = (status: string) =>
        appointments.filter(item => item.status === status).length;

    const statusFilters = [
        { label: "All", value: "ALL" },
        { label: "Booked", value: "BOOKED" },
        { label: "Checked In", value: "CHECKED_IN" },
        { label: "Waiting", value: "WAITING" },
        { label: "In Consultation", value: "IN_CONSULTATION" },
        { label: "Completed", value: "COMPLETED" },
        { label: "Cancelled", value: "CANCELLED" }
    ];

    return (
        <div className="space-y-7 pb-8">

            {/* HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 mb-2">
                        <CalendarDays size={15} />
                        APPOINTMENT MANAGEMENT
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                        Appointment Queue
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        Manage patient appointments and consultation workflow.
                    </p>
                </div>

                <button
                    onClick={loadAppointments}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm shadow-md shadow-blue-200 transition disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh Queue
                </button>

            </div>

            {/* STATISTICS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                <StatCard
                    title="Total Appointments"
                    value={appointments.length}
                    icon={<CalendarDays size={21} />}
                    color="bg-blue-50 text-blue-600"
                />

                <StatCard
                    title="Waiting"
                    value={count("WAITING")}
                    icon={<Clock size={21} />}
                    color="bg-amber-50 text-amber-600"
                />

                <StatCard
                    title="In Consultation"
                    value={count("IN_CONSULTATION")}
                    icon={<Stethoscope size={21} />}
                    color="bg-purple-50 text-purple-600"
                />

                <StatCard
                    title="Completed"
                    value={count("COMPLETED")}
                    icon={<CheckCircle2 size={21} />}
                    color="bg-emerald-50 text-emerald-600"
                />

            </div>

            {/* QUEUE MANAGEMENT */}

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                {/* TOP BAR */}

                <div className="p-5 border-b border-slate-100">

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                        <div>
                            <h3 className="text-base font-bold text-slate-900">
                                Patient Appointment Records
                            </h3>

                            <p className="text-xs text-slate-500 mt-1">
                                View and manage appointment status.
                            </p>
                        </div>

                        <div className="relative w-full lg:w-80">
                            <Search
                                size={17}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search patient, ID or token..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition"
                            />
                        </div>

                    </div>

                    {/* FILTERS */}

                    <div className="flex gap-2 overflow-x-auto pt-5 pb-1">

                        {statusFilters.map(item => (
                            <button
                                key={item.value}
                                onClick={() => setFilter(item.value)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                                    filter === item.value
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "bg-slate-50 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                                }`}
                            >
                                {item.label}
                                {item.value !== "ALL" && (
                                    <span className="ml-2 opacity-70">
                                        {count(item.value)}
                                    </span>
                                )}
                                {item.value === "ALL" && (
                                    <span className="ml-2 opacity-70">
                                        {appointments.length}
                                    </span>
                                )}
                            </button>
                        ))}

                    </div>

                </div>

                {/* TABLE */}

                <div className="overflow-x-auto">

                    <table className="w-full min-w-[1050px] text-left">

                        <thead>
                            <tr className="bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-500">

                                <th className="px-5 py-4 font-bold">
                                    Token
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Patient Details
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Doctor
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Appointment Date
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Time
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Status
                                </th>

                                <th className="px-5 py-4 font-bold">
                                    Actions
                                </th>

                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {loading ? (

                                <tr>
                                    <td colSpan={7} className="py-16 text-center">
                                        <RefreshCw
                                            size={25}
                                            className="animate-spin mx-auto text-blue-500"
                                        />
                                        <p className="text-sm text-slate-500 mt-3">
                                            Loading appointments...
                                        </p>
                                    </td>
                                </tr>

                            ) : filteredAppointments.length === 0 ? (

                                <tr>
                                    <td colSpan={7} className="py-16 text-center">

                                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto text-slate-400">
                                            <CalendarDays size={27} />
                                        </div>

                                        <h3 className="text-sm font-bold text-slate-700 mt-4">
                                            No appointments found
                                        </h3>

                                        <p className="text-xs text-slate-400 mt-1">
                                            Try changing your search or status filter.
                                        </p>

                                    </td>
                                </tr>

                            ) : (

                                filteredAppointments.map(item => (

                                    <tr
                                        key={item._id}
                                        className="hover:bg-blue-50/30 transition-colors"
                                    >

                                        {/* TOKEN */}

                                        <td className="px-5 py-4">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-sm">
                                                #{item.tokenNumber}
                                            </div>
                                        </td>

                                        {/* PATIENT */}

                                        <td className="px-4 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                                                    <UserRound size={19} />
                                                </div>

                                                <div>
                                                    <p className="text-sm font-bold text-slate-800">
                                                        {item.patient?.firstName} {item.patient?.lastName}
                                                    </p>

                                                    <p className="text-[11px] text-slate-400 mt-1">
                                                        {item.patient?.patientId}
                                                    </p>
                                                </div>

                                            </div>

                                        </td>

                                        {/* DOCTOR */}

                                        <td className="px-4 py-4">

                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                                                    <Stethoscope size={15} />
                                                </div>

                                                <span className="text-sm font-medium text-slate-700">
                                                    Dr. {item.doctor?.firstName} {item.doctor?.lastName}
                                                </span>
                                            </div>

                                        </td>

                                        {/* DATE */}

                                        <td className="px-4 py-4">
                                            <span className="text-sm text-slate-600">
                                                {new Date(item.appointmentDate).toLocaleDateString("en-IN", {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric"
                                                })}
                                            </span>
                                        </td>

                                        {/* TIME */}

                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <Clock size={14} className="text-slate-400" />
                                                {item.appointmentTime}
                                            </div>
                                        </td>

                                        {/* STATUS */}

                                        <td className="px-4 py-4">
                                            <StatusBadge status={item.status} />
                                        </td>

                                        {/* ACTIONS */}

                                        <td className="px-5 py-4">

                                            <div className="flex flex-wrap items-center gap-2">

                                                {item.status === "BOOKED" && (
                                                    <ActionButton
                                                        label="Check In"
                                                        icon={<LogIn size={14} />}
                                                        color="green"
                                                        disabled={processing === item._id}
                                                        onClick={() => action(
                                                            item._id,
                                                            "check-in",
                                                            "Checked In"
                                                        )}
                                                    />
                                                )}

                                                {item.status === "CHECKED_IN" && (
                                                    <ActionButton
                                                        label="Waiting"
                                                        icon={<Hourglass size={14} />}
                                                        color="amber"
                                                        disabled={processing === item._id}
                                                        onClick={() => action(
                                                            item._id,
                                                            "waiting",
                                                            "Moved to Waiting"
                                                        )}
                                                    />
                                                )}

                                                {item.status === "WAITING" && (
                                                    <ActionButton
                                                        label="Start"
                                                        icon={<Play size={14} />}
                                                        color="blue"
                                                        disabled={processing === item._id}
                                                        onClick={() => action(
                                                            item._id,
                                                            "start",
                                                            "Consultation Started"
                                                        )}
                                                    />
                                                )}

                                                {item.status === "IN_CONSULTATION" && (
                                                    <ActionButton
                                                        label="Complete"
                                                        icon={<CheckCircle2 size={14} />}
                                                        color="purple"
                                                        disabled={processing === item._id}
                                                        onClick={() => action(
                                                            item._id,
                                                            "complete",
                                                            "Consultation Completed"
                                                        )}
                                                    />
                                                )}

                                                {!["COMPLETED", "CANCELLED"].includes(item.status) && (
                                                    <ActionButton
                                                        label="Cancel"
                                                        icon={<XCircle size={14} />}
                                                        color="red"
                                                        disabled={processing === item._id}
                                                        onClick={() => action(
                                                            item._id,
                                                            "cancel",
                                                            "Appointment Cancelled",
                                                            {
                                                                cancelledBy: "RECEPTION",
                                                                reason: "Cancelled"
                                                            }
                                                        )}
                                                    />
                                                )}

                                            </div>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

                {/* FOOTER */}

                <div className="px-5 py-4 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                    <p className="text-xs text-slate-400">
                        Showing {filteredAppointments.length} of {appointments.length} appointments
                    </p>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <ClipboardList size={15} />
                        Minavi Health Care
                    </div>
                </div>

            </div>

        </div>
    );
};

/* STAT CARD */

function StatCard({
    title,
    value,
    icon,
    color
}: {
    title: string;
    value: number;
    icon: React.ReactNode;
    color: string;
}) {
    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition">
            <div className="flex justify-between items-center">
                <div>
                    <p className="text-xs font-medium text-slate-500">
                        {title}
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-2">
                        {value}
                    </h3>
                </div>

                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
                    {icon}
                </div>
            </div>
        </div>
    );
}

/* STATUS BADGE */

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        BOOKED: "bg-blue-50 text-blue-700",
        CONFIRMED: "bg-cyan-50 text-cyan-700",
        CHECKED_IN: "bg-indigo-50 text-indigo-700",
        WAITING: "bg-amber-50 text-amber-700",
        IN_CONSULTATION: "bg-purple-50 text-purple-700",
        COMPLETED: "bg-emerald-50 text-emerald-700",
        CANCELLED: "bg-red-50 text-red-700",
        NO_SHOW: "bg-slate-100 text-slate-600",
        POSTPONED: "bg-orange-50 text-orange-700",
        RESCHEDULED: "bg-pink-50 text-pink-700"
    };

    return (
        <span className={`inline-flex px-2.5 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap ${styles[status] || "bg-slate-100 text-slate-600"}`}>
            {status?.replace(/_/g, " ") || "UNKNOWN"}
        </span>
    );
}

/* ACTION BUTTON */

function ActionButton({
    label,
    icon,
    color,
    onClick,
    disabled
}: {
    label: string;
    icon: React.ReactNode;
    color: string;
    onClick: () => void;
    disabled?: boolean;
}) {
    const styles: Record<string, string> = {
        green: "bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white",
        amber: "bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white",
        blue: "bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white",
        purple: "bg-purple-50 text-purple-700 hover:bg-purple-600 hover:text-white",
        red: "bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
    };

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[11px] font-bold transition disabled:opacity-50 disabled:cursor-not-allowed ${styles[color]}`}
        >
            {disabled ? (
                <RefreshCw size={13} className="animate-spin" />
            ) : icon}
            {disabled ? "Processing" : label}
        </button>
    );
}

export default AppointmentList;
