
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  Clock3,
  RefreshCw,
  Search,
  Stethoscope,
  UserRound,
  XCircle,
  CalendarX,
  ArrowRight,
  Languages,
} from "lucide-react";
import api from "../../api/axios";

interface Doctor {
  _id: string;
  doctorId: string;
  firstName: string;
  lastName?: string;
  gender?: string;
  photo?: string;
  qualification?: string;
  specialization?: string;
  department?: string;
  experience?: number;
  consultationFee?: number;
  followUpFee?: number;
  biography?: string;
  languages?: string[];
  consultationStatus:
    | "AVAILABLE"
    | "BUSY"
    | "OFFLINE"
    | "ON_LEAVE";
  acceptAppointments: boolean;
  availableDays?: string[];
  startTime?: string;
  endTime?: string;
  slotDuration?: number;
  isActive: boolean;
}

type AvailabilityStatus =
  | "AVAILABLE"
  | "BUSY"
  | "OFFLINE"
  | "ON_LEAVE"
  | "OUTSIDE_HOURS"
  | "NOT_SCHEDULED"
  | "NOT_ACCEPTING";

const getLocalDay = () =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "long",
  }).format(new Date());

const getCurrentTime = () => {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
};

const toMinutes = (time?: string) => {
  if (!time || !/^\d{2}:\d{2}$/.test(time)) return null;

  const [hours, minutes] = time.split(":").map(Number);

  if (hours > 23 || minutes > 59) return null;

  return hours * 60 + minutes;
};

const formatTime = (time?: string) => {
  if (!time) return "Not specified";

  const minutes = toMinutes(time);
  if (minutes === null) return time;

  const [hours, mins] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, mins, 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
};

const getDoctorName = (doctor: Doctor) =>
  `Dr. ${doctor.firstName} ${doctor.lastName || ""}`.trim();

const getAvailability = (doctor: Doctor): AvailabilityStatus => {
  if (!doctor.isActive) return "OFFLINE";

  if (doctor.consultationStatus === "ON_LEAVE") {
    return "ON_LEAVE";
  }

  if (doctor.consultationStatus === "OFFLINE") {
    return "OFFLINE";
  }

  const today = getLocalDay();

  if (
    doctor.availableDays?.length &&
    !doctor.availableDays.includes(today)
  ) {
    return "NOT_SCHEDULED";
  }

  if (!doctor.acceptAppointments) {
    return "NOT_ACCEPTING";
  }

  if (doctor.consultationStatus === "BUSY") {
    return "BUSY";
  }

  if (doctor.consultationStatus !== "AVAILABLE") {
    return "OFFLINE";
  }

  const currentTime = getCurrentTime();
  const start = toMinutes(doctor.startTime);
  const end = toMinutes(doctor.endTime);

  if (
    start !== null &&
    end !== null &&
    (currentTime < start || currentTime >= end)
  ) {
    return "OUTSIDE_HOURS";
  }

  return "AVAILABLE";
};

const statusConfig: Record<
  AvailabilityStatus,
  { label: string; dot: string; badge: string }
> = {
  AVAILABLE: {
    label: "Available Now",
    dot: "bg-green-500",
    badge: "bg-green-50 text-green-700 border-green-200",
  },
  BUSY: {
    label: "Currently Busy",
    dot: "bg-amber-500",
    badge: "bg-amber-50 text-amber-700 border-amber-200",
  },
  OFFLINE: {
    label: "Offline",
    dot: "bg-slate-400",
    badge: "bg-slate-100 text-slate-600 border-slate-200",
  },
  ON_LEAVE: {
    label: "On Leave",
    dot: "bg-red-500",
    badge: "bg-red-50 text-red-700 border-red-200",
  },
  OUTSIDE_HOURS: {
    label: "Outside Working Hours",
    dot: "bg-orange-500",
    badge: "bg-orange-50 text-orange-700 border-orange-200",
  },
  NOT_SCHEDULED: {
    label: "Not Scheduled Today",
    dot: "bg-slate-400",
    badge: "bg-slate-100 text-slate-600 border-slate-200",
  },
  NOT_ACCEPTING: {
    label: "Not Accepting Appointments",
    dot: "bg-purple-500",
    badge: "bg-purple-50 text-purple-700 border-purple-200",
  },
};

const getInitials = (doctor: Doctor) =>
  `${doctor.firstName?.[0] || ""}${doctor.lastName?.[0] || ""}`.toUpperCase();

export default function DoctorsAvailability() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("ALL");
  const [availability, setAvailability] = useState("ALL");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  const fetchDoctors = useCallback(async () => {
    try {
      setError("");

      const response = await api.get("/doctors");

      const result = response.data?.data;

      const doctorList = Array.isArray(result)
        ? result
        : Array.isArray(result?.doctors)
          ? result.doctors
          : Array.isArray(result?.data)
            ? result.data
            : [];

      setDoctors(doctorList);
      setLastUpdated(new Date());
    } catch (err: any) {
      console.error("Doctors fetch error:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load doctors. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDoctors();

    const refreshInterval = window.setInterval(fetchDoctors, 60000);
    const clockInterval = window.setInterval(
      () => setCurrentTime(new Date()),
      30000
    );

    return () => {
      window.clearInterval(refreshInterval);
      window.clearInterval(clockInterval);
    };
  }, [fetchDoctors]);

  const activeDoctors = useMemo(
    () => doctors.filter((doctor) => doctor.isActive),
    [doctors]
  );

  const departments = useMemo(
    () =>
      Array.from(
        new Set(
          activeDoctors
            .map((doctor) => doctor.department)
            .filter((value): value is string => Boolean(value))
        )
      ).sort(),
    [activeDoctors]
  );

  const stats = useMemo(() => {
    const statuses = activeDoctors.map(getAvailability);

    return {
      total: activeDoctors.length,
      available: statuses.filter((s) => s === "AVAILABLE").length,
      busy: statuses.filter((s) => s === "BUSY").length,
      unavailable: statuses.filter(
        (s) =>
          s !== "AVAILABLE" &&
          s !== "BUSY"
      ).length,
    };
  }, [activeDoctors, currentTime]);

  const filteredDoctors = useMemo(() => {
    return activeDoctors.filter((doctor) => {
      const name = getDoctorName(doctor).toLowerCase();

      const matchesSearch =
        name.includes(search.toLowerCase()) ||
        doctor.specialization?.toLowerCase().includes(search.toLowerCase()) ||
        doctor.department?.toLowerCase().includes(search.toLowerCase()) ||
        doctor.doctorId?.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "ALL" || doctor.department === department;

      const matchesAvailability =
        availability === "ALL" ||
        getAvailability(doctor) === availability;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesAvailability
      );
    });
  }, [activeDoctors, search, department, availability, currentTime]);

  const today = getLocalDay();

  const todayDate = currentTime.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const clock = currentTime.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-4 py-6 text-slate-700 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-7xl space-y-7">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-teal-700">
              <Stethoscope size={16} />
              MINAVI Health Care
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Doctors Availability
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Check today's doctor schedules and consultation availability.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-teal-100 bg-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <CalendarDays size={15} className="text-teal-700" />
                Today
              </div>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {todayDate}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Local time: {clock}
              </p>
            </div>

            <button
              onClick={fetchDoctors}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-4 text-sm font-bold text-white shadow-[0_5px_0_#0b514d] transition hover:-translate-y-0.5 hover:bg-[#115e59] hover:shadow-[0_7px_0_#0b514d] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                size={17}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            title="Total Doctors"
            value={stats.total}
            icon={<UserRound size={23} />}
            color="teal"
          />

          <SummaryCard
            title="Available Now"
            value={stats.available}
            icon={<CheckCircle2 size={23} />}
            color="green"
          />

          <SummaryCard
            title="Currently Busy"
            value={stats.busy}
            icon={<Activity size={23} />}
            color="amber"
          />

          <SummaryCard
            title="Unavailable"
            value={stats.unavailable}
            icon={<XCircle size={23} />}
            color="red"
          />

        </div>

        {/* LIVE STATUS */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
            </span>

            <div>
              <p className="text-sm font-bold text-slate-900">
                Live Availability Overview
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Doctor information refreshes automatically every 60 seconds.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            {lastUpdated
              ? `Last updated: ${lastUpdated.toLocaleTimeString("en-IN")}`
              : "Waiting for doctor information..."}
          </p>
        </div>

        {/* FILTERS */}
        <div className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_230px_230px]">

            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctor, specialization or ID..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-[#f8fbfb] pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
              />
            </div>

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="h-12 rounded-xl border border-slate-200 bg-[#f8fbfb] px-4 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            >
              <option value="ALL">All Departments</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="h-12 rounded-xl border border-slate-200 bg-[#f8fbfb] px-4 text-sm text-slate-700 outline-none focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10"
            >
              <option value="ALL">All Availability</option>
              {Object.entries(statusConfig).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.label}
                </option>
              ))}
            </select>

          </div>
        </div>

        {/* DOCTOR LIST */}
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                All Doctors
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Showing {filteredDoctors.length} of {activeDoctors.length} active doctors
              </p>
            </div>

            <span className="rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800">
              {today}
            </span>
          </div>

          {loading && doctors.length === 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse rounded-3xl border border-teal-100 bg-white"
                />
              ))}
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
              <XCircle className="mx-auto text-red-500" size={32} />
              <p className="mt-3 font-bold text-red-800">{error}</p>
              <button
                onClick={fetchDoctors}
                className="mt-4 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredDoctors.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-teal-200 bg-white px-6 py-16 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-700">
                <Search size={27} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                No doctors found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setDepartment("ALL");
                  setAvailability("ALL");
                }}
                className="mt-5 text-sm font-bold text-teal-700 hover:text-teal-900"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredDoctors.map((doctor) => {
                const status = getAvailability(doctor);
                const config = statusConfig[status];
                const canBook = status === "AVAILABLE";

                return (
                  <article
                    key={doctor._id}
                    className="group overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-[0_7px_0_#dcece7] transition duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_10px_0_#cce5dc,0_20px_35px_rgba(15,70,58,.08)]"
                  >
                    <div className="h-2 bg-gradient-to-r from-teal-600 via-cyan-500 to-teal-400" />

                    <div className="p-6">

                      {/* DOCTOR PROFILE */}
                      <div className="flex items-start gap-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-teal-100 bg-teal-50">
                          {doctor.photo ? (
                            <img
                              src={doctor.photo}
                              alt={getDoctorName(doctor)}
                              className="h-full w-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          ) : null}

                          <div className="absolute inset-0 -z-0 grid place-items-center text-2xl font-extrabold text-teal-700">
                            {getInitials(doctor)}
                          </div>
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="truncate text-lg font-extrabold text-slate-900">
                            {getDoctorName(doctor)}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-teal-700">
                            {doctor.specialization || "General Practitioner"}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {doctor.qualification || "Qualification not specified"}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            ID: {doctor.doctorId}
                          </p>
                        </div>
                      </div>

                      {/* AVAILABILITY */}
                      <div className="mt-6 rounded-2xl border border-slate-100 bg-[#f8fbfb] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                            Today's Status
                          </span>

                          <span
                            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ${config.badge}`}
                          >
                            <span className={`h-2 w-2 rounded-full ${config.dot}`} />
                            {config.label}
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3">
                          <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <Clock3 size={14} />
                              Start Time
                            </div>
                            <p className="mt-1 text-sm font-bold text-slate-800">
                              {formatTime(doctor.startTime)}
                            </p>
                          </div>

                          <div>
                            <div className="flex items-center gap-2 text-xs text-slate-400">
                              <Clock3 size={14} />
                              End Time
                            </div>
                            <p className="mt-1 text-sm font-bold text-slate-800">
                              {formatTime(doctor.endTime)}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 border-t border-slate-200 pt-3">
                          <p className="text-xs font-semibold text-slate-500">
                            Working Days
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-700">
                            {doctor.availableDays?.length
                              ? doctor.availableDays.join(", ")
                              : "Not specified"}
                          </p>
                        </div>
                      </div>

                      {/* DETAILS */}
                      <div className="mt-5 space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-xs text-slate-500">
                            <Stethoscope size={15} />
                            Department
                          </span>
                          <span className="text-right text-xs font-bold text-slate-800">
                            {doctor.department || "Not specified"}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-xs text-slate-500">
                            <Activity size={15} />
                            Experience
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {doctor.experience ?? 0} years
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <span className="flex items-center gap-2 text-xs text-slate-500">
                            <CalendarDays size={15} />
                            Slot Duration
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {doctor.slotDuration
                              ? `${doctor.slotDuration} minutes`
                              : "Not specified"}
                          </span>
                        </div>

                        {doctor.languages?.length ? (
                          <div className="flex items-start justify-between gap-3">
                            <span className="flex items-center gap-2 text-xs text-slate-500">
                              <Languages size={15} />
                              Languages
                            </span>
                            <span className="text-right text-xs font-bold text-slate-800">
                              {doctor.languages.join(", ")}
                            </span>
                          </div>
                        ) : null}
                      </div>

                      {/* FEE */}
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-5">
                        <div>
                          <p className="text-xs text-slate-400">
                            Consultation Fee
                          </p>
                          <p className="mt-1 text-xl font-extrabold text-slate-900">
                            ₹{(doctor.consultationFee ?? 0).toLocaleString("en-IN")}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-slate-400">
                            Follow-up Fee
                          </p>
                          <p className="mt-1 text-sm font-bold text-slate-700">
                            ₹{(doctor.followUpFee ?? 0).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>

                      {/* ACTION */}
                      <div className="mt-5">
                        {canBook ? (
                          <Link
                            to={`/patient/book-appointment?doctorId=${encodeURIComponent(doctor._id)}`}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3.5 text-sm font-bold text-white shadow-[0_5px_0_#0b514d] transition hover:-translate-y-0.5 hover:bg-[#115e59] hover:shadow-[0_7px_0_#0b514d]"
                          >
                            Book Appointment
                            <ArrowRight size={17} />
                          </Link>
                        ) : (
                          <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-5 py-3.5 text-sm font-semibold text-slate-500">
                            <CalendarX size={16} />
                            Booking Currently Unavailable
                          </div>
                        )}
                      </div>

                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* STATUS LEGEND */}
        <div className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900">
            Availability Status Guide
          </h3>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {[
              ["bg-green-500", "Available Now"],
              ["bg-amber-500", "Busy"],
              ["bg-red-500", "On Leave"],
              ["bg-slate-400", "Offline / Not Scheduled"],
              ["bg-orange-500", "Outside Working Hours"],
              ["bg-purple-500", "Not Accepting Appointments"],
            ].map(([color, label]) => (
              <div key={label} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                <span className="text-xs text-slate-600">{label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "teal" | "green" | "amber" | "red";
}) {
  const colors = {
    teal: "bg-teal-50 text-teal-700 border-teal-100",
    green: "bg-green-50 text-green-700 border-green-100",
    amber: "bg-amber-50 text-amber-700 border-amber-100",
    red: "bg-red-50 text-red-700 border-red-100",
  };

  return (
    <div className="rounded-2xl border border-teal-100 bg-white p-5 shadow-[0_5px_0_#dcece7] transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-extrabold tabular-nums text-slate-900">
            {value}
          </p>
        </div>

        <div className={`grid h-12 w-12 place-items-center rounded-2xl border ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
