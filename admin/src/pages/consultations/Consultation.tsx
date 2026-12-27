
import { useEffect, useState } from "react";
import {
    Search,
    CalendarDays,
    Stethoscope,
    UserRound,
    Clock3,
    CheckCircle2,
    RefreshCw,
    ClipboardList,
    Activity,
    FileText,
    ArrowRight,
    Users
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";

interface Patient {
    _id?: string;
    patientId?: string;
    firstName?: string;
    lastName?: string;
    mobile?: string;
}

interface Doctor {
    _id?: string;
    doctorId?: string;
    firstName?: string;
    lastName?: string;
    specialization?: string;
}

interface Consultation {
    _id: string;
    consultationNumber?: string;
    patient?: Patient;
    doctor?: Doctor;
    appointment?: {
        appointmentNumber?: string;
        appointmentDate?: string;
        appointmentTime?: string;
    };
    diagnosis?: string;
    followUpDate?: string;
    status?: string;
    createdAt?: string;
    completedAt?: string;
}

const Consultations = () => {
    const [consultations, setConsultations] = useState<Consultation[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("ALL");

    useEffect(() => {
        loadConsultations();
    }, []);

    const loadConsultations = async () => {
        try {
            setLoading(true);

            const res = await api.get("/consultations");

            setConsultations(res.data?.data || []);
        } catch (error: any) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load consultations"
            );
        } finally {
            setLoading(false);
        }
    };

    const formatDate = (date?: string) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const patientName = (patient?: Patient) => {
        if (!patient) return "Unknown Patient";

        return `${patient.firstName || ""} ${patient.lastName || ""}`.trim();
    };

    const doctorName = (doctor?: Doctor) => {
        if (!doctor) return "Unknown Doctor";

        return `Dr. ${doctor.firstName || ""} ${doctor.lastName || ""}`.trim();
    };

    const filtered = consultations.filter(item => {
        const searchText = search.toLowerCase();

        const patient = patientName(item.patient).toLowerCase();
        const doctor = doctorName(item.doctor).toLowerCase();

        const number = (item.consultationNumber || "").toLowerCase();
        const patientId = (item.patient?.patientId || "").toLowerCase();

        const searchMatch =
            patient.includes(searchText) ||
            doctor.includes(searchText) ||
            number.includes(searchText) ||
            patientId.includes(searchText);

        const statusMatch =
            status === "ALL" || item.status === status;

        return searchMatch && statusMatch;
    });

    const count = (value: string) =>
        consultations.filter(item => item.status === value).length;

    const filters = [
        { label: "All", value: "ALL" },
        { label: "In Progress", value: "IN_PROGRESS" },
        { label: "Completed", value: "COMPLETED" },
        { label: "Draft", value: "DRAFT" }
    ];

    return (
        <div className="space-y-7 pb-8">

            {/* HEADER */}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 mb-2">
                        <Stethoscope size={15} />
                        CLINICAL MANAGEMENT
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
                        Consultations
                    </h1>

                    <p className="text-sm text-slate-500 mt-2">
                        Manage patient consultations, diagnoses and follow-ups.
                    </p>
                </div>

                <button
                    onClick={loadConsultations}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-blue-200 transition disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh
                </button>

            </div>

            {/* STATISTICS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                <StatCard
                    title="Total Consultations"
                    value={consultations.length}
                    icon={<ClipboardList size={21} />}
                    color="bg-blue-50 text-blue-600"
                />

                <StatCard
                    title="In Progress"
                    value={count("IN_PROGRESS")}
                    icon={<Activity size={21} />}
                    color="bg-purple-50 text-purple-600"
                />

                <StatCard
                    title="Completed"
                    value={count("COMPLETED")}
                    icon={<CheckCircle2 size={21} />}
                    color="bg-emerald-50 text-emerald-600"
                />

                <StatCard
                    title="Draft"
                    value={count("DRAFT")}
                    icon={<FileText size={21} />}
                    color="bg-amber-50 text-amber-600"
                />

            </div>

            {/* CONSULTATION DIRECTORY */}

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                {/* SEARCH HEADER */}

                <div className="p-5 border-b border-slate-100">

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                        <div>
                            <h3 className="text-base font-bold text-slate-900">
                                Consultation Records
                            </h3>

                            <p className="text-xs text-slate-500 mt-1">
                                Review patient clinical records and consultation history.
                            </p>
                        </div>

                        <div className="relative w-full lg:w-80">

                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search patient, doctor or ID..."
                                className="w-full h-11 pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition"
                            />

                        </div>

                    </div>

                    {/* STATUS FILTERS */}

                    <div className="flex gap-2 overflow-x-auto pt-5 pb-1">

                        {filters.map(item => (

                            <button
                                key={item.value}
                                onClick={() => setStatus(item.value)}
                                className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                                    status === item.value
                                        ? "bg-blue-600 text-white shadow-sm"
                                        : "bg-slate-50 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                                }`}
                            >
                                {item.label}

                                <span className="ml-2 opacity-70">
                                    {item.value === "ALL"
                                        ? consultations.length
                                        : count(item.value)}
                                </span>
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
                                    Consultation ID
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Patient
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Doctor
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Date
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Diagnosis
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Follow-up
                                </th>

                                <th className="px-4 py-4 font-bold">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-center font-bold">
                                    Record
                                </th>

                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">

                            {loading ? (

                                <tr>
                                    <td colSpan={8} className="py-16 text-center">

                                        <RefreshCw
                                            size={25}
                                            className="animate-spin mx-auto text-blue-500"
                                        />

                                        <p className="text-sm text-slate-500 mt-3">
                                            Loading consultations...
                                        </p>

                                    </td>
                                </tr>

                            ) : filtered.length === 0 ? (

                                <tr>
                                    <td colSpan={8} className="py-16 text-center">

                                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto text-slate-400">
                                            <Stethoscope size={27} />
                                        </div>

                                        <h3 className="text-sm font-bold text-slate-700 mt-4">
                                            No consultations found
                                        </h3>

                                        <p className="text-xs text-slate-400 mt-1">
                                            Try changing your search or status filter.
                                        </p>

                                    </td>
                                </tr>

                            ) : (

                                filtered.map(consultation => (

                                    <tr
                                        key={consultation._id}
                                        className="hover:bg-blue-50/30 transition-colors"
                                    >

                                        {/* CONSULTATION ID */}

                                        <td className="px-5 py-4">

                                            <p className="text-sm font-bold text-blue-600">
                                                {consultation.consultationNumber || "—"}
                                            </p>

                                            <p className="text-[11px] text-slate-400 mt-1">
                                                {consultation.appointment?.appointmentNumber || "Consultation"}
                                            </p>

                                        </td>

                                        {/* PATIENT */}

                                        <td className="px-4 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 shrink-0 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                                    <UserRound size={18} />
                                                </div>

                                                <div>
                                                    <p className="text-sm font-bold text-slate-800">
                                                        {patientName(consultation.patient)}
                                                    </p>

                                                    <p className="text-[11px] text-slate-400 mt-1">
                                                        {consultation.patient?.patientId || "Patient"}
                                                    </p>
                                                </div>

                                            </div>

                                        </td>

                                        {/* DOCTOR */}

                                        <td className="px-4 py-4">

                                            <div className="flex items-center gap-2">

                                                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                                                    <Stethoscope size={16} />
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold text-slate-700">
                                                        {doctorName(consultation.doctor)}
                                                    </p>

                                                    <p className="text-[11px] text-slate-400 mt-1">
                                                        {consultation.doctor?.specialization || "Medical Specialist"}
                                                    </p>
                                                </div>

                                            </div>

                                        </td>

                                        {/* DATE */}

                                        <td className="px-4 py-4">

                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                <CalendarDays size={15} className="text-slate-400" />
                                                {formatDate(consultation.createdAt)}
                                            </div>

                                        </td>

                                        {/* DIAGNOSIS */}

                                        <td className="px-4 py-4">

                                            <span
                                                title={consultation.diagnosis || ""}
                                                className="block max-w-[170px] truncate text-sm text-slate-600"
                                            >
                                                {consultation.diagnosis || "—"}
                                            </span>

                                        </td>

                                        {/* FOLLOW-UP */}

                                        <td className="px-4 py-4">

                                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                                {consultation.followUpDate ? (
                                                    <>
                                                        <CalendarDays size={14} className="text-slate-400" />
                                                        {formatDate(consultation.followUpDate)}
                                                    </>
                                                ) : (
                                                    <span className="text-slate-400">
                                                        No follow-up
                                                    </span>
                                                )}
                                            </div>

                                        </td>

                                        {/* STATUS */}

                                        <td className="px-4 py-4">
                                            <StatusBadge status={consultation.status} />
                                        </td>

                                        {/* ACTION */}

                                        <td className="px-5 py-4 text-center">

                                            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-50 text-slate-500 text-xs font-semibold">
                                                <FileText size={15} />
                                                Admin View Only
                                            </span>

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
                        Showing {filtered.length} of {consultations.length} consultations
                    </p>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <Users size={15} />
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

            <div className="flex items-center justify-between">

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

function StatusBadge({ status }: { status?: string }) {
    const value = status || "PENDING";

    const styles: Record<string, string> = {
        COMPLETED: "bg-emerald-50 text-emerald-700",
        IN_PROGRESS: "bg-blue-50 text-blue-700",
        DRAFT: "bg-amber-50 text-amber-700"
    };

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap ${
            styles[value] || "bg-slate-100 text-slate-600"
        }`}>
            {value === "COMPLETED" && <CheckCircle2 size={12} />}
            {value === "IN_PROGRESS" && <Clock3 size={12} />}
            {value.replace(/_/g, " ")}
        </span>
    );
}

export default Consultations;
