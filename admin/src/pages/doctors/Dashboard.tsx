
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Users,
  Clock,
  ClipboardCheck,
  Play,
  ArrowUpRight,
  Stethoscope,
  RefreshCw,
  UserRound,
  Activity,
} from "lucide-react";
import api from "../../api/axios";
import toast from "react-hot-toast";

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

const Dashboard = () => {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const res = await api.get("/doctor/dashboard");
      const data = res.data?.data;

      setDashboard({
        doctor: data?.doctor || null,
        todayAppointments: Number(data?.todayAppointments || 0),
        completedConsultations: Number(
          data?.completedConsultations || 0
        ),
        pendingAppointments: Number(data?.pendingAppointments || 0),
        queue: Array.isArray(data?.queue) ? data.queue : [],
      });
    } catch (error: any) {
      console.error("Doctor dashboard error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to load dashboard"
      );

      setDashboard({
        doctor: null,
        todayAppointments: 0,
        completedConsultations: 0,
        pendingAppointments: 0,
        queue: [],
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin mx-auto" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
        <Activity className="mx-auto text-slate-300" size={36} />
        <h2 className="mt-4 font-semibold text-slate-800">
          Dashboard unavailable
        </h2>
        <button
          onClick={loadDashboard}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={15} />
          Try again
        </button>
      </div>
    );
  }

  const stats = [
    {
      title: "Today's Appointments",
      value: dashboard.todayAppointments,
      icon: CalendarDays,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      accent: "bg-blue-500",
    },
    {
      title: "Waiting Patients",
      value: dashboard.pendingAppointments,
      icon: Clock,
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      accent: "bg-amber-500",
    },
    {
      title: "Completed Consultations",
      value: dashboard.completedConsultations,
      icon: Users,
      iconBg: "bg-violet-50",
      iconColor: "text-violet-600",
      accent: "bg-violet-500",
    },
    {
      title: "Completed",
      value: dashboard.completedConsultations,
      icon: ClipboardCheck,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      accent: "bg-emerald-500",
    },
  ];

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
            <Stethoscope size={15} />
            Doctor Workspace
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Doctor Dashboard
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Welcome back
            {dashboard.doctor?.firstName
              ? `, Dr. ${dashboard.doctor.firstName}`
              : ""}. Here's your practice overview.
          </p>
        </div>

        <button
          onClick={loadDashboard}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 sm:p-8 text-white shadow-lg shadow-blue-900/10">
        <div className="absolute -right-10 -top-16 h-56 w-56 rounded-full border border-white/10" />
        <div className="absolute right-16 -bottom-24 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-blue-50">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Doctor Portal
          </div>

          <h2 className="mt-4 text-xl sm:text-2xl font-bold">
            Your patients, your practice.
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-blue-100">
            Stay on top of today's appointments and provide a smooth
            consultation experience for every patient.
          </p>

          <Link
            to="/doctor/appointments"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50"
          >
            View appointments
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">
            Today's Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your appointment and consultation statistics
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`absolute left-0 top-0 h-full w-1 ${stat.accent}`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400">
                      Today's activity
                    </p>
                  </div>

                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
                  >
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Queue */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <CalendarDays size={18} />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Today's Patient Queue
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Manage and review your scheduled patient appointments.
            </p>
          </div>

          <Link
            to="/doctor/appointments"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            View all
            <ArrowUpRight size={15} />
          </Link>
        </div>

        {dashboard.queue.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
              <CalendarDays size={30} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-800">
              No appointments in the queue
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your scheduled patient appointments will appear here
              when they are available.
            </p>

            <Link
              to="/doctor/appointments"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View appointments
              <ArrowUpRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">Token</th>
                  <th className="px-6 py-4">Patient</th>
                  <th className="px-6 py-4">Gender</th>
                  <th className="px-6 py-4">Age</th>
                  <th className="px-6 py-4">Time</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {dashboard.queue.map((item) => {
                  const patientName = [
                    item.patient?.firstName,
                    item.patient?.lastName,
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <tr
                      key={item._id}
                      className="transition hover:bg-blue-50/30"
                    >
                      <td className="px-6 py-4">
                        <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-bold text-slate-700">
                          #{item.tokenNumber ?? "-"}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                            <UserRound size={17} />
                          </div>

                          <div>
                            <p className="font-semibold text-slate-800">
                              {patientName || "Unknown Patient"}
                            </p>
                            {item.patient?.patientId && (
                              <p className="mt-0.5 text-xs text-slate-400">
                                {item.patient.patientId}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {item.patient?.gender || "-"}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {item.patient?.age ?? "-"}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Clock size={14} className="text-slate-400" />
                          {item.appointmentTime || "-"}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={item.status} />
                      </td>

                      <td className="px-6 py-4 text-right">
                        {item.status === "WAITING" && (
                          <Link
                            to={`/doctor/consultation/${item._id}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
                          >
                            <Play size={13} />
                            Start
                          </Link>
                        )}

                        {item.status === "IN_CONSULTATION" && (
                          <Link
                            to={`/doctor/consultation/${item._id}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-violet-700"
                          >
                            <Play size={13} />
                            Continue
                          </Link>
                        )}

                        {item.status === "COMPLETED" && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                            <ClipboardCheck size={15} />
                            Completed
                          </span>
                        )}

                        {![
                          "WAITING",
                          "IN_CONSULTATION",
                          "COMPLETED",
                        ].includes(item.status || "") && (
                          <span className="text-xs text-slate-400">
                            No action
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {dashboard.queue.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-5 py-3.5 sm:px-6">
            <p className="text-xs text-slate-500">
              Showing {dashboard.queue.length} patient
              {dashboard.queue.length !== 1 ? "s" : ""}
            </p>
            <Link
              to="/doctor/appointments"
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              Open appointment list
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

const StatusBadge = ({ status }: { status?: string }) => {
  const styles: Record<string, string> = {
    WAITING: "bg-amber-50 text-amber-700 ring-amber-200",
    IN_CONSULTATION: "bg-violet-50 text-violet-700 ring-violet-200",
    COMPLETED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    CANCELLED: "bg-rose-50 text-rose-700 ring-rose-200",
    PENDING: "bg-slate-100 text-slate-600 ring-slate-200",
  };

  const value = status || "UNKNOWN";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ring-inset ${
        styles[value] || "bg-slate-100 text-slate-600 ring-slate-200"
      }`}
    >
      {value.replaceAll("_", " ")}
    </span>
  );
};

export default Dashboard;
