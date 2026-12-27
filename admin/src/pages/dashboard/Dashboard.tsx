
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
  RefreshCw,
  CalendarDays,
  TrendingUp,
  Wallet,
  ClipboardList,
  Plus,
  UserPlus,
  FileText,
} from "lucide-react";

import api from "../../api/axios";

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

interface QuickActionProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  className: string;
}

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats>({});
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      const [dashboard, today, doctorList] = await Promise.all([
        api.get("/appointments/dashboard"),
        api.get("/appointments/today"),
        api.get("/doctors"),
      ]);

      setStats(dashboard.data?.data || {});
      setAppointments(today.data?.data || []);
      setDoctors(doctorList.data?.data || []);
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const paymentStats = useMemo(() => {
    const pending = appointments.filter(
      (item) => item.paymentStatus === "PENDING"
    ).length;

    const paid = appointments.filter(
      (item) => item.paymentStatus === "PAID"
    ).length;

    const revenue = appointments.reduce((total, item) => {
      if (item.paymentStatus === "PAID") {
        return (
          total +
          Number(item.paymentAmount || item.appointmentFee || 0)
        );
      }

      return total;
    }, 0);

    return { pending, paid, revenue };
  }, [appointments]);

  const availableDoctors = doctors.filter(
    (doctor) => doctor.consultationStatus === "AVAILABLE"
  ).length;

  const busyDoctors = doctors.filter(
    (doctor) => doctor.consultationStatus === "BUSY"
  ).length;

  const onLeaveDoctors = doctors.filter(
    (doctor) => doctor.consultationStatus === "ON_LEAVE"
  ).length;

  const todayDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const statCards = [
    {
      title: "Total Appointments",
      value: stats.total || 0,
      icon: Calendar,
      color: "blue",
    },
    {
      title: "Booked",
      value: stats.booked || 0,
      icon: CalendarDays,
      color: "cyan",
    },
    {
      title: "Waiting",
      value: stats.waiting || 0,
      icon: Clock,
      color: "amber",
    },
    {
      title: "In Consultation",
      value: stats.consultation || 0,
      icon: Stethoscope,
      color: "purple",
    },
    {
      title: "Completed",
      value: stats.completed || 0,
      icon: CheckCircle2,
      color: "green",
    },
    {
      title: "Total Doctors",
      value: doctors.length,
      icon: Users,
      color: "pink",
    },
  ];

  const iconStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    cyan: "bg-cyan-50 text-cyan-600",
    amber: "bg-amber-50 text-amber-600",
    purple: "bg-purple-50 text-purple-600",
    green: "bg-emerald-50 text-emerald-600",
    pink: "bg-pink-50 text-pink-600",
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-[3px] border-blue-100 border-t-blue-600" />
        <p className="mt-4 text-sm font-medium text-slate-500">
          Loading dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-8">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-blue-600">
            <Activity size={15} />
            HEALTHCARE OVERVIEW
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Welcome to Minavi Health Care. Here's your daily overview.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 md:flex">
            <CalendarDays size={17} className="text-blue-600" />
            {todayDate}
          </div>

          <button
            type="button"
            onClick={() => loadDashboard(false)}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>
      </div>

      {/* QUICK CREATE BUTTONS */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Link
          to="/patients/new"
          className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50/70 p-4 transition hover:border-blue-300 hover:bg-blue-50"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
              <UserPlus size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                Add Patient
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Register a new patient
              </p>
            </div>
          </div>
          <ArrowRight size={17} className="text-blue-600" />
        </Link>

        <Link
          to="/doctors/new"
          className="flex items-center justify-between rounded-xl border border-cyan-100 bg-cyan-50/70 p-4 transition hover:border-cyan-300 hover:bg-cyan-50"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-cyan-600">
              <Stethoscope size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                Add Doctor
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Register a new doctor
              </p>
            </div>
          </div>
          <ArrowRight size={17} className="text-cyan-600" />
        </Link>

        <Link
          to="/appointments/new"
          className="flex items-center justify-between rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 transition hover:border-indigo-300 hover:bg-indigo-50"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600">
              <Calendar size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800">
                New Appointment
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Schedule a consultation
              </p>
            </div>
          </div>
          <ArrowRight size={17} className="text-indigo-600" />
        </Link>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/40"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconStyles[item.color]}`}
                >
                  <Icon size={21} />
                </div>

                <span className="mt-2 h-2 w-2 rounded-full bg-emerald-400" />
              </div>

              <p className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
                {item.value}
              </p>

              <p className="mt-1 text-xs font-medium text-slate-500">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* FINANCIAL SUMMARY */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Financial Overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Today's payment performance
            </p>
          </div>

          <Link
            to="/payments"
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            Payment Details <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white shadow-lg shadow-blue-200/50">
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <Wallet size={22} />
              </div>
              <TrendingUp size={21} className="text-blue-200" />
            </div>

            <p className="mt-5 text-sm text-blue-100">
              Today's Revenue
            </p>

            <h3 className="mt-2 text-3xl font-bold">
              ₹{paymentStats.revenue.toLocaleString("en-IN")}
            </h3>

            <p className="mt-2 text-xs text-blue-100">
              Verified payments
            </p>
          </div>

          <SummaryCard
            title="Pending Payments"
            value={paymentStats.pending}
            subtitle="Require verification"
            icon={<CreditCard size={22} />}
            iconClass="bg-amber-50 text-amber-600"
            link="/payments"
          />

          <SummaryCard
            title="Paid Appointments"
            value={paymentStats.paid}
            subtitle="Today's verified payments"
            icon={<CheckCircle2 size={22} />}
            iconClass="bg-emerald-50 text-emerald-600"
            link="/payments"
          />
        </div>
      </div>

      {/* APPOINTMENTS AND DOCTORS */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* APPOINTMENT QUEUE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Today's Appointment Queue
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {appointments.length} appointments scheduled today
              </p>
            </div>

            <Link
              to="/appointments"
              className="flex items-center gap-1 text-sm font-semibold text-blue-600"
            >
              View All <ArrowRight size={15} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4 font-bold">Token</th>
                  <th className="px-4 py-4 font-bold">Patient</th>
                  <th className="px-4 py-4 font-bold">Doctor</th>
                  <th className="px-4 py-4 font-bold">Time</th>
                  <th className="px-4 py-4 font-bold">Payment</th>
                  <th className="px-4 py-4 font-bold">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {appointments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center">
                      <CalendarDays
                        size={30}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 text-sm font-semibold text-slate-600">
                        No appointments today
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        Your appointment queue is empty.
                      </p>

                      <Link
                        to="/appointments/new"
                        className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-600"
                      >
                        <Plus size={14} />
                        Create Appointment
                      </Link>
                    </td>
                  </tr>
                ) : (
                  appointments.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-blue-50/30"
                    >
                      <td className="px-5 py-4">
                        <span className="text-sm font-bold text-blue-600">
                          #{item.tokenNumber ?? "—"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                            <UserRound size={17} />
                          </div>

                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {item.patient?.firstName}{" "}
                              {item.patient?.lastName}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {item.patient?.patientId || "Patient"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          Dr. {item.doctor?.firstName}{" "}
                          {item.doctor?.lastName}
                        </p>
                      </td>

                      <td className="px-4 py-4">
                        <span className="text-sm text-slate-600">
                          {item.appointmentTime || "—"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <PaymentBadge status={item.paymentStatus} />
                      </td>

                      <td className="px-4 py-4">
                        <StatusBadge status={item.status || "BOOKED"} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-3">
            <p className="text-xs text-slate-400">
              Showing today's appointments
            </p>
          </div>
        </div>

        {/* DOCTOR PANEL */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Medical Team
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Doctor availability
              </p>
            </div>

            <Link
              to="/doctors"
              className="text-sm font-semibold text-blue-600"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-3 divide-x divide-slate-100 border-b border-slate-100">
            <DoctorMiniStat
              label="Available"
              value={availableDoctors}
              className="text-emerald-600"
            />

            <DoctorMiniStat
              label="Busy"
              value={busyDoctors}
              className="text-amber-600"
            />

            <DoctorMiniStat
              label="On Leave"
              value={onLeaveDoctors}
              className="text-red-500"
            />
          </div>

          <div className="max-h-[440px] divide-y divide-slate-100 overflow-y-auto">
            {doctors.length === 0 ? (
              <div className="p-12 text-center">
                <Stethoscope
                  className="mx-auto text-slate-300"
                  size={30}
                />
                <p className="mt-3 text-sm text-slate-500">
                  No doctors found
                </p>
                <Link
                  to="/doctors/new"
                  className="mt-3 inline-block text-xs font-semibold text-blue-600"
                >
                  Add Doctor
                </Link>
              </div>
            ) : (
              doctors.map((doctor) => (
                <Link
                  key={doctor._id}
                  to={`/doctors/${doctor._id}/edit`}
                  className="flex items-center justify-between gap-2 p-4 transition hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Stethoscope size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        Dr. {doctor.firstName} {doctor.lastName}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {doctor.department ||
                          doctor.specialization ||
                          "Doctor"}
                      </p>
                    </div>
                  </div>

                  <DoctorStatus status={doctor.consultationStatus} />
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* ALL MANAGEMENT ROUTES */}
      <div>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Management Modules
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Access all healthcare management sections
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <QuickAction
            title="Patients"
            description="View and manage patient records"
            icon={<Users size={21} />}
            link="/patients"
            className="bg-blue-50 text-blue-600"
          />

          <QuickAction
            title="Add Patient"
            description="Register a new patient"
            icon={<UserPlus size={21} />}
            link="/patients/new"
            className="bg-sky-50 text-sky-600"
          />

          <QuickAction
            title="Doctors"
            description="Manage doctors and availability"
            icon={<UserCheck size={21} />}
            link="/doctors"
            className="bg-cyan-50 text-cyan-600"
          />

          <QuickAction
            title="Add Doctor"
            description="Register a new doctor"
            icon={<Stethoscope size={21} />}
            link="/doctors/new"
            className="bg-teal-50 text-teal-600"
          />

          <QuickAction
            title="Appointments"
            description="Manage scheduled appointments"
            icon={<Calendar size={21} />}
            link="/appointments"
            className="bg-indigo-50 text-indigo-600"
          />

          <QuickAction
            title="New Appointment"
            description="Schedule a patient appointment"
            icon={<Plus size={21} />}
            link="/appointments/new"
            className="bg-violet-50 text-violet-600"
          />

          <QuickAction
            title="Consultations"
            description="Manage patient consultations"
            icon={<Stethoscope size={21} />}
            link="/consultations"
            className="bg-purple-50 text-purple-600"
          />

          <QuickAction
            title="Prescriptions"
            description="Manage patient prescriptions"
            icon={<ClipboardList size={21} />}
            link="/prescriptions"
            className="bg-emerald-50 text-emerald-600"
          />

          <QuickAction
            title="Billing & Payments"
            description="Verify and manage payments"
            icon={<CreditCard size={21} />}
            link="/payments"
            className="bg-amber-50 text-amber-600"
          />
        </div>
      </div>

      {/* PAYMENT ALERT */}
      {paymentStats.pending > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <AlertCircle size={20} />
          </div>

          <div className="flex-1">
            <h3 className="text-sm font-bold text-amber-900">
              Pending payment verification
            </h3>

            <p className="mt-1 text-xs text-amber-800">
              {paymentStats.pending} today's payment(s) are waiting for verification.
            </p>

            <Link
              to="/payments"
              className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-900 hover:underline"
            >
              Review Payments <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}

    </div>
  );
};

/* SUMMARY CARD */
function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  iconClass,
  link,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  iconClass: string;
  link?: string;
}) {
  const content = (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-slate-900">
            {value}
          </h3>

          <p className="mt-2 text-xs text-slate-400">
            {subtitle}
          </p>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );

  return link ? (
    <Link to={link} className="block">
      {content}
    </Link>
  ) : (
    content
  );
}

/* DOCTOR MINI STAT */
function DoctorMiniStat({
  label,
  value,
  className,
}: {
  label: string;
  value: number;
  className: string;
}) {
  return (
    <div className="px-1 py-4 text-center">
      <p className={`text-xl font-bold ${className}`}>
        {value}
      </p>
      <p className="mt-1 text-[10px] font-semibold text-slate-400">
        {label}
      </p>
    </div>
  );
}

/* PAYMENT BADGE */
function PaymentBadge({ status }: { status?: string }) {
  const paid = status === "PAID";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${
        paid
          ? "bg-emerald-50 text-emerald-700"
          : status === "REFUNDED"
          ? "bg-slate-100 text-slate-600"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {status || "PENDING"}
    </span>
  );
}

/* APPOINTMENT STATUS */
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
    RESCHEDULED: "bg-pink-50 text-pink-700",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

/* DOCTOR STATUS */
function DoctorStatus({ status }: { status?: string }) {
  const normalized = status || "UNKNOWN";

  const styles: Record<string, string> = {
    AVAILABLE: "bg-emerald-50 text-emerald-700",
    BUSY: "bg-amber-50 text-amber-700",
    ON_LEAVE: "bg-red-50 text-red-700",
    OFFLINE: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ${
        styles[normalized] || "bg-slate-100 text-slate-600"
      }`}
    >
      {normalized.replace(/_/g, " ")}
    </span>
  );
}

/* QUICK ACTION */
function QuickAction({
  title,
  description,
  icon,
  link,
  className,
}: QuickActionProps) {
  return (
    <Link
      to={link}
      className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50"
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${className}`}
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold text-slate-800">
            {title}
          </h3>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>
        </div>

        <ArrowRight
          size={17}
          className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
        />
      </div>
    </Link>
  );
}

export default Dashboard;
