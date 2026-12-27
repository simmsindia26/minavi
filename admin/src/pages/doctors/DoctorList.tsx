
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Plus,
  Search,
  Eye,
  Pencil,
  CalendarDays,
  UserCheck,
  Trash2,
  Stethoscope,
  Users,
  CheckCircle2,
  Clock3,
  IndianRupee,
  RefreshCw,
  X,
  Activity,
  ShieldCheck,
} from "lucide-react";
import api from "../../api/axios";

interface Doctor {
  _id: string;
  doctorId: string;
  firstName: string;
  lastName: string;
  department: string;
  specialization: string;
  experience: number;
  consultationFee: number;
  followUpFee: number;
  consultationStatus: string;
  acceptAppointments: boolean;
  hasLogin: boolean;
}

const DoctorList = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const res = await api.get("/doctors");
      setDoctors(res.data.data || []);
    } catch (error) {
      console.error("Load doctors error:", error);
      toast.error("Unable to load doctors");
    } finally {
      setLoading(false);
    }
  };

  const searchDoctor = async () => {
    try {
      if (!search.trim()) {
        loadDoctors();
        return;
      }

      const res = await api.get(
        `/doctors/search?search=${encodeURIComponent(search)}`
      );

      setDoctors(res.data.data || []);
    } catch (error) {
      console.error("Search doctor error:", error);
      toast.error("Search failed");
    }
  };

  const enableLogin = async (id: string) => {
    try {
      const res = await api.patch(`/doctors/${id}/enable-login`);

      toast.success("Doctor login enabled");

      alert(
        `Doctor Login\n\nUsername : ${res.data.data.username}\nPassword : ${res.data.data.password}`
      );

      loadDoctors();
    } catch (error: any) {
      console.error("Enable login error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to enable login"
      );
    }
  };

  const deleteDoctor = async (id: string) => {
    if (!confirm("Are you sure you want to delete this doctor?")) {
      return;
    }

    try {
      await api.delete(`/doctors/${id}`);
      toast.success("Doctor deleted");
      loadDoctors();
    } catch (error: any) {
      console.error("Delete doctor error:", error);

      toast.error(
        error.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  const clearSearch = () => {
    setSearch("");
    loadDoctors();
  };

  const available = doctors.filter(
    (d) => d.consultationStatus === "AVAILABLE"
  ).length;

  const busy = doctors.filter(
    (d) => d.consultationStatus === "BUSY"
  ).length;

  const loginEnabled = doctors.filter(
    (d) => d.hasLogin
  ).length;

  const statusStyle = (status: string) => {
    switch (status) {
      case "AVAILABLE":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "BUSY":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "OFFLINE":
        return "bg-slate-100 text-slate-600 border-slate-200";
      case "ON_LEAVE":
        return "bg-rose-50 text-rose-700 border-rose-100";
      default:
        return "bg-slate-100 text-slate-600 border-slate-200";
    }
  };

  const initials = (doctor: Doctor) =>
    `${doctor.firstName?.charAt(0) || ""}${doctor.lastName?.charAt(0) || ""}`.toUpperCase();

  const StatCard = ({
    title,
    value,
    icon: Icon,
    color,
    bg,
    subtitle,
  }: {
    title: string;
    value: number;
    icon: any;
    color: string;
    bg: string;
    subtitle: string;
  }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-400">
            {subtitle}
          </p>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg} ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-md bg-blue-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600">
              Healthcare Management
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
            Doctors
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage doctor profiles, consultation fees and availability.
          </p>
        </div>

        <Link
          to="/doctors/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Doctor
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Doctors"
          value={doctors.length}
          icon={Users}
          color="text-blue-600"
          bg="bg-blue-50"
          subtitle="Registered doctors"
        />

        <StatCard
          title="Available"
          value={available}
          icon={CheckCircle2}
          color="text-emerald-600"
          bg="bg-emerald-50"
          subtitle="Ready for consultation"
        />

        <StatCard
          title="Currently Busy"
          value={busy}
          icon={Clock3}
          color="text-amber-600"
          bg="bg-amber-50"
          subtitle="Doctors marked busy"
        />

        <StatCard
          title="Login Enabled"
          value={loginEnabled}
          icon={ShieldCheck}
          color="text-violet-600"
          bg="bg-violet-50"
          subtitle="Doctor accounts activated"
        />
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  searchDoctor();
                }
              }}
              placeholder="Search by doctor name, department or specialization..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={searchDoctor}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 md:flex-none"
            >
              <Search size={17} />
              Search
            </button>

            <button
              type="button"
              onClick={clearSearch}
              disabled={!search}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Clear
            </button>

            <button
              type="button"
              onClick={loadDoctors}
              title="Refresh doctors"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <RefreshCw size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Doctor Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Doctor Directory
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Doctor profiles and account information
            </p>
          </div>

          <span className="w-fit rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
            {doctors.length} Doctors
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80">
                {[
                  "Doctor",
                  "Doctor ID",
                  "Department",
                  "Experience",
                  "Consultation Fees",
                  "Availability",
                  "Login Access",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-left text-[11px] font-bold uppercase tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <RefreshCw
                        size={25}
                        className="animate-spin text-blue-600"
                      />
                      <p className="text-sm text-slate-500">
                        Loading doctors...
                      </p>
                    </div>
                  </td>
                </tr>
              ) : doctors.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-16 text-center">
                    <div className="flex flex-col items-center">
                      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                        <Stethoscope size={25} />
                      </div>
                      <h3 className="font-semibold text-slate-700">
                        No doctors found
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        Try another search or add a new doctor.
                      </p>
                      {search && (
                        <button
                          onClick={clearSearch}
                          className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                          Clear search
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                doctors.map((doctor) => (
                  <tr
                    key={doctor._id}
                    className="transition hover:bg-blue-50/30"
                  >
                    {/* Doctor */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                          {initials(doctor)}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            Dr. {doctor.firstName} {doctor.lastName}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {doctor.specialization}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* ID */}
                    <td className="px-5 py-4">
                      <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-600">
                        {doctor.doctorId || "—"}
                      </span>
                    </td>

                    {/* Department */}
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-700">
                        {doctor.department || "—"}
                      </p>
                    </td>

                    {/* Experience */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Activity
                          size={15}
                          className="text-slate-400"
                        />
                        {doctor.experience ?? 0} years
                      </div>
                    </td>

                    {/* Fees */}
                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        <p className="flex items-center gap-1 text-sm font-bold text-slate-800">
                          <IndianRupee size={13} />
                          {doctor.consultationFee ?? 0}
                        </p>
                        <p className="text-xs text-slate-400">
                          Follow-up: ₹{doctor.followUpFee ?? 0}
                        </p>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold ${statusStyle(
                          doctor.consultationStatus
                        )}`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {doctor.consultationStatus?.replace("_", " ") ||
                          "UNKNOWN"}
                      </span>

                      <p className="mt-1.5 text-[10px] text-slate-400">
                        {doctor.acceptAppointments
                          ? "Appointments enabled"
                          : "Appointments disabled"}
                      </p>
                    </td>

                    {/* Login */}
                    <td className="px-5 py-4">
                      {doctor.hasLogin ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 size={14} />
                          Enabled
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => enableLogin(doctor._id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100"
                        >
                          <ShieldCheck size={14} />
                          Enable Login
                        </button>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <Link
                          to={`/doctors/${doctor._id}`}
                          title="View Doctor"
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={17} />
                        </Link>

                        <Link
                          to={`/doctors/${doctor._id}/edit`}
                          title="Edit Doctor"
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil size={17} />
                        </Link>

                        <Link
                          to={`/doctors/${doctor._id}/schedule`}
                          title="Doctor Schedule"
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <CalendarDays size={17} />
                        </Link>

                        <button
                          type="button"
                          title="Enable Doctor Login"
                          onClick={() => {
                            if (!doctor.hasLogin) {
                              enableLogin(doctor._id);
                            }
                          }}
                          disabled={doctor.hasLogin}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <UserCheck size={17} />
                        </button>

                        <button
                          type="button"
                          title="Delete Doctor"
                          onClick={() => deleteDoctor(doctor._id)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {!loading && doctors.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing {doctors.length} doctor
              {doctors.length !== 1 ? "s" : ""}
            </p>

            <p className="flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck size={14} />
              Doctor management
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
