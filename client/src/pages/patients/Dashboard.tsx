
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileText,
  HeartPulse,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
  UserRound,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

import api from "../../api/axios";
import usePatientAuthStore from "../../store/patientAuthStore";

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

interface DashboardResponse {
  stats?: {
    appointments?: number;
    consultations?: number;
  };
  upcomingAppointment?: UpcomingAppointment | null;
  nextFollowUp?: NextFollowUp | null;
}

const quickLinks = [
  {
    title: "Book Appointment",
    description: "Schedule your next consultation with our doctor.",
    path: "/book-appointment",
    icon: CalendarPlus,
    iconStyle: "bg-teal-50 text-teal-700",
    accent: "group-hover:border-teal-200",
  },
  {
    title: "My Appointments",
    description: "Track your upcoming and previous appointments.",
    path: "/appointments",
    icon: CalendarDays,
    iconStyle: "bg-blue-50 text-blue-700",
    accent: "group-hover:border-blue-200",
  },
  {
    title: "Consultations",
    description: "Review your consultation history and records.",
    path: "/consultations",
    icon: Stethoscope,
    iconStyle: "bg-violet-50 text-violet-700",
    accent: "group-hover:border-violet-200",
  },
  {
    title: "Prescriptions",
    description: "Access remedies and prescribed medicines.",
    path: "/prescriptions",
    icon: FileText,
    iconStyle: "bg-amber-50 text-amber-700",
    accent: "group-hover:border-amber-200",
  },
  {
    title: "My Profile",
    description: "View and update your personal information.",
    path: "/profile",
    icon: UserRound,
    iconStyle: "bg-rose-50 text-rose-700",
    accent: "group-hover:border-rose-200",
  },
  {
    title: "Change Password",
    description: "Keep your patient account secure.",
    path: "/change-password",
    icon: ShieldCheck,
    iconStyle: "bg-slate-100 text-slate-700",
    accent: "group-hover:border-slate-300",
  },
];

const Dashboard = () => {
  const patient = usePatientAuthStore((state) => state.patient);

  const [stats, setStats] = useState<DashboardStats>({
    appointments: 0,
    consultations: 0,
  });

  const [upcomingAppointment, setUpcomingAppointment] =
    useState<UpcomingAppointment | null>(null);

  const [nextFollowUp, setNextFollowUp] =
    useState<NextFollowUp | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("/patient/dashboard");
      const data: DashboardResponse = res.data?.data || {};

      setStats({
        appointments: data.stats?.appointments ?? 0,
        consultations: data.stats?.consultations ?? 0,
      });

      setUpcomingAppointment(data.upcomingAppointment || null);
      setNextFollowUp(data.nextFollowUp || null);
    } catch (err) {
      console.error("Patient Dashboard Error:", err);
      setError("Unable to load your dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const formatDate = (date?: string) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const doctorName = (doctor?: Doctor) => {
    if (!doctor) return "Doctor";

    if (doctor.name) return doctor.name;

    const name = `${doctor.firstName || ""} ${doctor.lastName || ""}`.trim();

    return name ? `Dr. ${name}` : "Doctor";
  };

  const firstName = patient?.firstName || "Patient";
  const fullName = `${patient?.firstName || ""} ${patient?.lastName || ""}`.trim();

  const getAppointmentStatus = (status?: string) => {
    const normalized = (status || "pending").toLowerCase();

    if (["confirmed", "approved", "booked"].includes(normalized)) {
      return "bg-emerald-50 text-emerald-700 ring-emerald-100";
    }

    if (["cancelled", "rejected"].includes(normalized)) {
      return "bg-rose-50 text-rose-700 ring-rose-100";
    }

    if (["completed"].includes(normalized)) {
      return "bg-blue-50 text-blue-700 ring-blue-100";
    }

    return "bg-amber-50 text-amber-700 ring-amber-100";
  };

  const getToday = () =>
    new Date().toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <div className="min-h-screen space-y-7 pb-8">
      {/* Welcome Banner */}
      <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#064e49] via-[#0f766e] to-[#0d9488] px-6 py-8 text-white shadow-xl shadow-teal-900/10 sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10 bg-white/[0.04]" />
        <div className="pointer-events-none absolute -bottom-36 right-1/4 h-80 w-80 rounded-full border border-white/10 bg-white/[0.04]" />
        <div className="pointer-events-none absolute right-12 top-12 hidden opacity-10 lg:block">
          <HeartPulse size={170} strokeWidth={0.8} />
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-teal-50 backdrop-blur-sm">
              <Sparkles size={14} />
              MINAVI HEALTH CARE · PATIENT PORTAL
            </div>

            <p className="text-sm font-medium text-teal-100">
              {getToday()}
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-[42px]">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-teal-50/90 sm:text-base">
              Your health journey, appointments and consultation records —
              everything you need to stay connected with your care, in one place.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                <UserRound size={14} />
                Patient ID: {patient?.patientId || "—"}
              </span>

              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 text-xs font-semibold text-emerald-50">
                <CheckCircle2 size={14} />
                Active Account
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-6 py-4 text-sm font-bold text-teal-900 shadow-lg shadow-teal-950/10 transition duration-300 hover:-translate-y-1 hover:bg-teal-50"
            >
              <CalendarPlus size={19} />
              Book Appointment
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/profile"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <UserRound size={17} />
              View My Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <div className="flex flex-col gap-3 rounded-2xl border border-rose-100 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-rose-700">{error}</p>
          <button
            type="button"
            onClick={loadDashboard}
            className="inline-flex items-center gap-2 text-sm font-semibold text-rose-700 hover:text-rose-900"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      {/* Dashboard Statistics */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
              Your Overview
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              Your healthcare at a glance
            </h2>
          </div>

          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-teal-200 hover:text-teal-700 disabled:opacity-50"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <StatCard
            title="Total Appointments"
            value={stats.appointments}
            loading={loading}
            description="Your appointment history"
            icon={CalendarDays}
            iconStyle="bg-teal-50 text-teal-700"
            link="/appointments"
            linkText="View appointments"
          />

          <StatCard
            title="Total Consultations"
            value={stats.consultations}
            loading={loading}
            description="Your medical consultations"
            icon={Stethoscope}
            iconStyle="bg-violet-50 text-violet-700"
            link="/consultations"
            linkText="View consultations"
          />
        </div>
      </section>

      {/* Quick Access */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Patient Services
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            Quick access
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Everything you need to manage your healthcare journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative flex min-h-[150px] items-start gap-4 overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.accent}`}
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-slate-50 transition-transform duration-500 group-hover:scale-150" />

                <div className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.iconStyle}`}>
                  <Icon size={23} strokeWidth={1.9} />
                </div>

                <div className="relative z-10 min-w-0 flex-1">
                  <h3 className="font-bold text-slate-800 transition group-hover:text-teal-800">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-teal-700">
                    Open service
                    <ChevronRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Appointment & Follow-up */}
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
            Your Care Schedule
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            Appointments & follow-ups
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {/* Upcoming Appointment */}
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <CalendarDays size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Upcoming Appointment
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Your next scheduled visit
                  </p>
                </div>
              </div>

              <Link
                to="/appointments"
                className="text-xs font-bold text-teal-700 transition hover:text-teal-900"
              >
                View all
              </Link>
            </div>

            <div className="p-5 sm:p-6">
              {loading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-4 w-32 rounded bg-slate-100" />
                  <div className="h-6 w-48 rounded bg-slate-100" />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-24 rounded-xl bg-slate-100" />
                    <div className="h-24 rounded-xl bg-slate-100" />
                  </div>
                </div>
              ) : upcomingAppointment ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Consulting Doctor
                    </p>
                    <h4 className="mt-2 text-xl font-bold text-slate-900">
                      {doctorName(upcomingAppointment.doctor)}
                    </h4>
                    {upcomingAppointment.doctor?.specialization && (
                      <p className="mt-1 text-sm text-slate-500">
                        {upcomingAppointment.doctor.specialization}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                      <CalendarDays size={19} className="text-teal-700" />
                      <p className="mt-3 text-xs font-medium text-slate-500">
                        Appointment Date
                      </p>
                      <p className="mt-1 text-sm font-bold leading-5 text-slate-800">
                        {formatDate(upcomingAppointment.appointmentDate)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                      <Clock3 size={19} className="text-teal-700" />
                      <p className="mt-3 text-xs font-medium text-slate-500">
                        Appointment Time
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {upcomingAppointment.appointmentTime || "Not available"}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold capitalize ring-1 ring-inset ${getAppointmentStatus(upcomingAppointment.status)}`}>
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {upcomingAppointment.status || "Pending"}
                    </span>

                    <Link
                      to="/appointments"
                      className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-900"
                    >
                      Appointment details
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ) : (
                <EmptyState
                  icon={CalendarDays}
                  title="No upcoming appointment"
                  description="You don't have any upcoming appointments. Schedule your next visit when you're ready."
                  actionText="Book Appointment"
                  actionPath="/book-appointment"
                />
              )}
            </div>
          </div>

          {/* Next Follow-up */}
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md">
            <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                <ClipboardList size={21} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Next Follow-up
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Your doctor's recommended follow-up
                </p>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {loading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-28 rounded-xl bg-slate-100" />
                  <div className="h-4 w-40 rounded bg-slate-100" />
                  <div className="h-10 rounded-xl bg-slate-100" />
                </div>
              ) : nextFollowUp ? (
                <div className="space-y-5">
                  <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 p-5">
                    <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-amber-100/60" />

                    <div className="relative">
                      <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                        <CalendarDays size={14} />
                        Recommended Follow-up Date
                      </div>

                      <h4 className="mt-3 text-2xl font-bold tracking-tight text-amber-950 sm:text-3xl">
                        {formatDate(nextFollowUp.followUpDate)}
                      </h4>

                      <p className="mt-2 text-sm text-amber-800">
                        Follow-up recommended by your doctor.
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Consulting Doctor
                    </p>
                    <p className="mt-1 font-bold text-slate-800">
                      {doctorName(nextFollowUp.doctor)}
                    </p>

                    {nextFollowUp.doctor?.specialization && (
                      <p className="mt-1 text-sm text-slate-500">
                        {nextFollowUp.doctor.specialization}
                      </p>
                    )}
                  </div>

                  <Link
                    to={`/book-appointment?doctor=${encodeURIComponent(
                      nextFollowUp.doctor?._id || ""
                    )}&date=${encodeURIComponent(nextFollowUp.followUpDate)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-teal-900 hover:shadow-md"
                  >
                    <CalendarPlus size={17} />
                    Book Follow-up Appointment
                    <ArrowRight size={16} />
                  </Link>
                </div>
              ) : (
                <EmptyState
                  icon={CheckCircle2}
                  title="No follow-up recommended"
                  description="There are no follow-up dates available in your consultation records at the moment."
                  actionText="Book an Appointment"
                  actionPath="/book-appointment"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="relative overflow-hidden rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-8 -top-12 h-40 w-40 rounded-full bg-teal-100/50" />

        <div className="relative flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-teal-800 shadow-sm">
              <HeartPulse size={23} />
            </div>

            <div>
              <h3 className="font-bold text-teal-950">
                Your health matters to us.
              </h3>
              <p className="mt-1 max-w-lg text-sm leading-6 text-teal-800/80">
                Keep your personal details up to date and access your healthcare
                records whenever you need them.
              </p>
            </div>
          </div>

          <Link
            to="/profile"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-teal-900"
          >
            Manage My Account
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

/* ----------------------------------
   Statistics Card
---------------------------------- */

interface StatCardProps {
  title: string;
  value: number;
  loading: boolean;
  description: string;
  icon: React.ElementType;
  iconStyle: string;
  link: string;
  linkText: string;
}

const StatCard = ({
  title,
  value,
  loading,
  description,
  icon: Icon,
  iconStyle,
  link,
  linkText,
}: StatCardProps) => {
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-lg sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>

          <h3 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
            {loading ? (
              <span className="inline-block h-10 w-14 animate-pulse rounded-lg bg-slate-100" />
            ) : (
              value
            )}
          </h3>

          <p className="mt-2 text-xs text-slate-400">{description}</p>
        </div>

        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${iconStyle}`}>
          <Icon size={26} strokeWidth={1.8} />
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <Link
          to={link}
          className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 transition hover:gap-3 hover:text-teal-900"
        >
          {linkText}
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
};

/* ----------------------------------
   Empty State
---------------------------------- */

interface EmptyStateProps {
  icon: React.ElementType;
  title: string;
  description: string;
  actionText: string;
  actionPath: string;
}

const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionText,
  actionPath,
}: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-7 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
        <Icon size={27} strokeWidth={1.7} />
      </div>

      <h4 className="mt-4 font-bold text-slate-800">{title}</h4>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        {description}
      </p>

      <Link
        to={actionPath}
        className="mt-5 inline-flex items-center gap-2 rounded-xl border border-teal-700 px-5 py-2.5 text-sm font-bold text-teal-800 transition hover:bg-teal-800 hover:text-white"
      >
        {actionText}
        <ArrowRight size={15} />
      </Link>
    </div>
  );
};

export default Dashboard;
