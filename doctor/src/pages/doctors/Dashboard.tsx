import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Brain,
  CalendarDays,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  ClipboardList,
  Clock,
  HeartPulse,
  Pill,
  Play,
  RefreshCw,
  Stethoscope,
  UserRound,
  Users,
  AlertCircle,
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

interface AnalyticsItem {
  _id: string;
  count: number;
}

interface TrendItem {
  _id: string;
  total: number;
  completed: number;
  waiting: number;
  inConsultation: number;
  cancelled: number;
}

interface DashboardData {
  doctor?: any;
  statistics?: {
    appointments?: number;
    waiting?: number;
    consultation?: number;
    completed?: number;
    totalConsultations?: number;
  };
  queue: QueueItem[];
  analytics?: {
    selectedPeriod?: string;
    dateRange?: { from?: string; to?: string };
    overview?: {
      appointments?: number;
      consultations?: number;
      completedConsultations?: number;
      draftConsultations?: number;
      previousAppointments?: number;
      previousConsultations?: number;
      appointmentChange?: number;
      consultationChange?: number;
    };
    appointmentTrend?: TrendItem[];
    patients?: {
      uniquePatients?: number;
      newPatients?: number;
      returningPatients?: number;
    };
    clinical?: {
      complaints?: AnalyticsItem[];
      diagnoses?: AnalyticsItem[];
      mindRubrics?: AnalyticsItem[];
      rubricCategories?: AnalyticsItem[];
      rubricIntensity?: AnalyticsItem[];
      remedies?: AnalyticsItem[];
      potencies?: AnalyticsItem[];
      motherTinctures?: AnalyticsItem[];
    };
    followUps?: {
      total?: number;
      upcoming?: number;
      overdue?: number;
      inSelectedPeriod?: number;
    };
  };
}

type Period = "day" | "week" | "month" | "custom";

const number = (value?: number) => Number(value || 0);
const shortDate = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });

const Dashboard = () => {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [period, setPeriod] = useState<Period>("week");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const loadDashboard = useCallback(async (selectedPeriod = period) => {
    try {
      setRefreshing(true);
      const params: Record<string, string> = { period: selectedPeriod };
      if (selectedPeriod === "custom") {
        if (!from || !to) {
          toast.error("Select both start and end dates.");
          return;
        }
        params.from = from;
        params.to = to;
      }

      const res = await api.get("/doctor/dashboard", { params });
      const data = res.data?.data || {};

      setDashboard({
        doctor: data.doctor || null,
        statistics: data.statistics || {},
        queue: Array.isArray(data.queue) ? data.queue : [],
        analytics: data.analytics || {},
      });
    } catch (error: any) {
      console.error("Doctor dashboard error:", error);
      toast.error(
        error?.response?.data?.message || "Unable to load dashboard"
      );
      if (!dashboard) {
        setDashboard({
          doctor: null,
          statistics: {},
          queue: [],
          analytics: {},
        });
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [period, from, to, dashboard]);

  useEffect(() => {
    loadDashboard(period);
    // Initial load only. Period changes are handled by the selector below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changePeriod = (value: Period) => {
    setPeriod(value);
    if (value === "custom") {
      setShowCustom(true);
      return;
    }
    setShowCustom(false);
    loadDashboard(value);
  };

  const applyCustomRange = () => {
    if (!from || !to) {
      toast.error("Please select both dates.");
      return;
    }
    if (from > to) {
      toast.error("Start date cannot be after end date.");
      return;
    }
    loadDashboard("custom");
  };

  const stats = [
    {
      title: "Today's appointments",
      value: number(dashboard?.statistics?.appointments),
      note: "Scheduled for today",
      icon: CalendarDays,
      tone: "blue",
    },
    {
      title: "Waiting patients",
      value: number(dashboard?.statistics?.waiting),
      note: "In today's queue",
      icon: Clock,
      tone: "amber",
    },
    {
      title: "In consultation",
      value: number(dashboard?.statistics?.consultation),
      note: "Currently being attended",
      icon: Stethoscope,
      tone: "violet",
    },
    {
      title: "Completed today",
      value: number(dashboard?.statistics?.completed),
      note: "Appointments completed",
      icon: ClipboardCheck,
      tone: "emerald",
    },
  ];

  const analytics = dashboard?.analytics;
  const overview = analytics?.overview;
  const clinical = analytics?.clinical;
  const trend = analytics?.appointmentTrend || [];
  const maxTrend = Math.max(1, ...trend.map((item) => number(item.total)));

  const periodLabel =
    period === "day"
      ? "Today"
      : period === "week"
        ? "This week"
        : period === "month"
          ? "This month"
          : "Custom range";

  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center rounded-3xl border border-slate-200 bg-white">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <Activity className="mx-auto text-slate-300" size={36} />
        <h2 className="mt-4 font-semibold text-slate-800">
          Dashboard unavailable
        </h2>
        <button
          onClick={() => loadDashboard()}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <RefreshCw size={15} /> Try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-10">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Doctor workspace
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Good day
            {dashboard.doctor?.firstName
              ? `, Dr. ${dashboard.doctor.firstName}`
              : ", Doctor"}
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Your practice overview, patient activity and clinical insights.
          </p>
        </div>
        <button
          type="button"
          onClick={() => loadDashboard()}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-600 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-60"
        >
          <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
          Refresh dashboard
        </button>
      </div>

      {/* Welcome banner */}
      <div className="doctor-dashboard-hero relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#102D59] via-[#1456A0] to-[#087F9B] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-8 lg:p-9">
        <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-28 right-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute right-10 top-8 hidden opacity-10 lg:block">
          <HeartPulse size={170} strokeWidth={1} />
        </div>
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-50 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />
            Doctor portal
          </div>
          <h2 className="mt-4 text-xl font-bold text-white sm:text-2xl">
            Your patients, your practice.
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-blue-100">
            Stay on top of appointments, understand clinical patterns and make
            every consultation count.
          </p>
          <Link
            to="/doctor/appointments"
            className="doctor-dashboard-cta mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            View appointments <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      {/* Today's cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">Today's overview</h2>
          <p className="mt-1 text-sm text-slate-500">
            Live appointment and consultation status.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            const tones: Record<string, string> = {
              blue: "bg-blue-50 text-blue-600 before:bg-blue-500",
              amber: "bg-amber-50 text-amber-600 before:bg-amber-500",
              violet: "bg-violet-50 text-violet-600 before:bg-violet-500",
              emerald: "bg-emerald-50 text-emerald-600 before:bg-emerald-500",
            };
            return (
              <div
                key={stat.title}
                className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg before:absolute before:bottom-5 before:left-0 before:top-5 before:w-1 before:rounded-r-full ${tones[stat.tone]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                      {stat.value}
                    </h3>
                    <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-50">
                    <Icon size={21} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Analytics */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <Activity size={19} className="text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Practice analytics
              </h2>
            </div>
            <p className="text-sm text-slate-500">
              Explore appointment activity and clinical patterns from your
              saved consultations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["day", "week", "month", "custom"] as Period[]).map((item) => (
              <button
                key={item}
                onClick={() => changePeriod(item)}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold capitalize transition ${
                  period === item
                    ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {item === "custom" ? "Date range" : item}
              </button>
            ))}
          </div>
        </div>

        {showCustom && (
          <div className="flex flex-col gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:flex-row sm:items-end">
            <label className="flex-1 text-xs font-bold text-slate-600">
              From
              <input
                type="date"
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
            <label className="flex-1 text-xs font-bold text-slate-600">
              To
              <input
                type="date"
                value={to}
                min={from || undefined}
                onChange={(event) => setTo(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </label>
            <button
              onClick={applyCustomRange}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
            >
              <CalendarRange size={16} /> Apply range
            </button>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title={`${periodLabel} appointments`}
            value={number(overview?.appointments)}
            icon={CalendarDays}
            color="blue"
            change={overview?.appointmentChange}
          />
          <MetricCard
            title={`${periodLabel} consultations`}
            value={number(overview?.consultations)}
            icon={Stethoscope}
            color="violet"
            change={overview?.consultationChange}
          />
          <MetricCard
            title="Completed consultations"
            value={number(overview?.completedConsultations)}
            icon={CheckCircle2}
            color="emerald"
          />
          <MetricCard
            title="Draft consultations"
            value={number(overview?.draftConsultations)}
            icon={ClipboardList}
            color="amber"
          />
        </div>

        {/* Appointment trend and patient summary */}
        <div className="grid gap-5 xl:grid-cols-[1.65fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-slate-900">
                  Appointment activity
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Daily appointment volume · {periodLabel.toLowerCase()}
                </p>
              </div>
              <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                {trend.reduce((sum, item) => sum + number(item.total), 0)} total
              </span>
            </div>
            {trend.length ? (
              <div className="mt-6 flex h-48 items-end gap-2 sm:gap-3">
                {trend.map((item) => (
                  <div
                    key={item._id}
                    className="flex min-w-0 flex-1 flex-col items-center gap-2"
                    title={`${item._id}: ${item.total} appointments`}
                  >
                    <span className="text-[10px] font-bold text-slate-500">
                      {item.total}
                    </span>
                    <div className="flex h-36 w-full max-w-10 items-end overflow-hidden rounded-t-lg bg-slate-100">
                      <div
                        className="w-full rounded-t-lg bg-gradient-to-t from-blue-700 to-cyan-400 transition-all"
                        style={{
                          height: `${Math.max(
                            item.total ? 7 : 0,
                            (number(item.total) / maxTrend) * 100
                          )}%`,
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-slate-400">
                      {shortDate(item._id)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyAnalytics message="No appointment activity for this period." />
            )}
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-[11px] text-slate-500">
              <Legend color="bg-blue-600" label="Appointments" />
              <span>Completed: {trend.reduce((s, x) => s + number(x.completed), 0)}</span>
              <span>Waiting: {trend.reduce((s, x) => s + number(x.waiting), 0)}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="font-bold text-slate-900">Patient overview</h3>
            <p className="mt-1 text-xs text-slate-500">
              Unique patients in selected period
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <Users size={28} />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-900">
                  {number(analytics?.patients?.uniquePatients)}
                </p>
                <p className="text-xs text-slate-500">Unique patients</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <PatientCount
                label="New in this period"
                value={number(analytics?.patients?.newPatients)}
                total={number(analytics?.patients?.uniquePatients)}
                color="bg-cyan-500"
              />
              <PatientCount
                label="Multiple visits in period"
                value={number(analytics?.patients?.returningPatients)}
                total={number(analytics?.patients?.uniquePatients)}
                color="bg-violet-500"
              />
            </div>
          </div>
        </div>

        {/* Clinical insight sections */}
        <div className="grid gap-5 xl:grid-cols-2">
          <AnalyticsList
            title="Common complaints"
            subtitle="Frequently recorded chief complaints"
            icon={Activity}
            items={clinical?.complaints}
            accent="blue"
          />
          <AnalyticsList
            title="Diagnosis overview"
            subtitle="Diagnosis recorded during consultations"
            icon={Stethoscope}
            items={clinical?.diagnoses}
            accent="cyan"
          />
          <AnalyticsList
            title="Mind rubrics"
            subtitle="Most frequently selected rubric observations"
            icon={Brain}
            items={clinical?.mindRubrics}
            accent="violet"
          />
          <AnalyticsList
            title="Rubric categories"
            subtitle="Distribution by recorded category"
            icon={ClipboardList}
            items={clinical?.rubricCategories}
            accent="indigo"
          />
          <AnalyticsList
            title="Prescribed remedies"
            subtitle="Most frequently recorded remedies"
            icon={Pill}
            items={clinical?.remedies}
            accent="emerald"
          />
          <AnalyticsList
            title="Potency distribution"
            subtitle="Potencies used in remedy prescriptions"
            icon={HeartPulse}
            items={clinical?.potencies}
            accent="amber"
          />
          <AnalyticsList
            title="Mother tinctures"
            subtitle="Most frequently recorded tinctures"
            icon={Activity}
            items={clinical?.motherTinctures}
            accent="teal"
          />
          <RubricIntensity items={clinical?.rubricIntensity} />
        </div>

        {/* Follow-ups */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2">
            <CalendarRange size={19} className="text-blue-600" />
            <div>
              <h3 className="font-bold text-slate-900">Follow-up overview</h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Based on saved consultation follow-up dates
              </p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <FollowupTile
              label="All scheduled"
              value={number(analytics?.followUps?.total)}
              tone="blue"
            />
            <FollowupTile
              label="Upcoming"
              value={number(analytics?.followUps?.upcoming)}
              tone="emerald"
            />
            <FollowupTile
              label="Overdue"
              value={number(analytics?.followUps?.overdue)}
              tone="rose"
            />
            <FollowupTile
              label="In selected period"
              value={number(analytics?.followUps?.inSelectedPeriod)}
              tone="violet"
            />
          </div>
        </div>
      </section>

      {/* Today's queue */}
      <section className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-200">
                <CalendarDays size={18} />
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Today's patient queue
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-500">
              Manage and review scheduled patient appointments.
            </p>
          </div>
          <Link
            to="/doctor/appointments"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-blue-100 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            View all <ArrowUpRight size={15} />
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
              Your scheduled patient appointments will appear here when they
              are available.
            </p>
            <Link
              to="/doctor/appointments"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              View appointments <ArrowUpRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-[0.16em] text-slate-500">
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
                      className="transition-colors hover:bg-blue-50/50"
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
                            <Play size={13} /> Start
                          </Link>
                        )}
                        {item.status === "IN_CONSULTATION" && (
                          <Link
                            to={`/doctor/consultation/${item._id}`}
                            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-violet-700"
                          >
                            <Play size={13} /> Continue
                          </Link>
                        )}
                        {item.status === "COMPLETED" && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                            <ClipboardCheck size={15} /> Completed
                          </span>
                        )}
                        {!["WAITING", "IN_CONSULTATION", "COMPLETED"].includes(
                          item.status || ""
                        ) && (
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

const MetricCard = ({
  title,
  value,
  icon: Icon,
  color,
  change,
}: {
  title: string;
  value: number;
  icon: any;
  color: string;
  change?: number;
}) => {
  const palette: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
            {value}
          </p>
          {change !== undefined && (
            <p
              className={`mt-2 inline-flex items-center gap-1 text-xs font-bold ${
                change >= 0 ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {change >= 0 ? (
                <ArrowUpRight size={13} />
              ) : (
                <ArrowDownRight size={13} />
              )}
              {Math.abs(change)}% vs previous period
            </p>
          )}
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${palette[color]}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
};

const AnalyticsList = ({
  title,
  subtitle,
  icon: Icon,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  icon: any;
  items?: AnalyticsItem[];
  accent: string;
}) => {
  const palette: Record<string, string> = {
    blue: "bg-blue-500",
    cyan: "bg-cyan-500",
    violet: "bg-violet-500",
    indigo: "bg-indigo-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    teal: "bg-teal-500",
  };
  const rows = items || [];
  const max = Math.max(1, ...rows.map((item) => number(item.count)));
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-blue-600">
          <Icon size={19} />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>
      {rows.length ? (
        <div className="mt-5 space-y-4">
          {rows.slice(0, 7).map((item, index) => (
            <div key={`${item._id}-${index}`}>
              <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
                <span className="min-w-0 truncate font-semibold text-slate-700" title={item._id}>
                  {item._id}
                </span>
                <span className="shrink-0 font-bold tabular-nums text-slate-500">
                  {item.count}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${palette[accent] || "bg-blue-500"}`}
                  style={{ width: `${(number(item.count) / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyAnalytics message="No records available for this period." />
      )}
    </div>
  );
};

const RubricIntensity = ({ items }: { items?: AnalyticsItem[] }) => {
  const counts = new Map((items || []).map((item) => [item._id, number(item.count)]));
  const total = [...counts.values()].reduce((sum, value) => sum + value, 0);
  const levels = [
    { key: "LOW", label: "Low", color: "bg-emerald-500", text: "text-emerald-700", bg: "bg-emerald-50" },
    { key: "MODERATE", label: "Moderate", color: "bg-amber-500", text: "text-amber-700", bg: "bg-amber-50" },
    { key: "HIGH", label: "High", color: "bg-rose-500", text: "text-rose-700", bg: "bg-rose-50" },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
          <Brain size={19} />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Rubric intensity</h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Recorded intensity across selected rubrics
          </p>
        </div>
      </div>
      {total ? (
        <>
          <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-slate-100">
            {levels.map((level) => (
              <div
                key={level.key}
                className={level.color}
                style={{ width: `${((counts.get(level.key) || 0) / total) * 100}%` }}
              />
            ))}
          </div>
          <div className="mt-5 space-y-3">
            {levels.map((level) => (
              <div key={level.key} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
                  <span className={`h-2.5 w-2.5 rounded-full ${level.color}`} />
                  {level.label}
                </span>
                <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${level.bg} ${level.text}`}>
                  {counts.get(level.key) || 0}
                </span>
              </div>
            ))}
          </div>
        </>
      ) : (
        <EmptyAnalytics message="No rubric intensity recorded for this period." />
      )}
    </div>
  );
};

const PatientCount = ({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) => (
  <div>
    <div className="mb-1.5 flex justify-between gap-3 text-xs">
      <span className="font-medium text-slate-600">{label}</span>
      <span className="font-bold text-slate-700">
        {value} ({total ? Math.round((value / total) * 100) : 0}%)
      </span>
    </div>
    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${total ? (value / total) * 100 : 0}%` }}
      />
    </div>
  </div>
);

const FollowupTile = ({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: string;
}) => {
  const styles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-700",
    emerald: "bg-emerald-50 text-emerald-700",
    rose: "bg-rose-50 text-rose-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return (
    <div className={`rounded-xl p-4 ${styles[tone]}`}>
      <p className="text-xs font-semibold opacity-80">{label}</p>
      <p className="mt-2 text-2xl font-extrabold">{value}</p>
    </div>
  );
};

const Legend = ({ color, label }: { color: string; label: string }) => (
  <span className="inline-flex items-center gap-1.5">
    <span className={`h-2 w-2 rounded-full ${color}`} />
    {label}
  </span>
);

const EmptyAnalytics = ({ message }: { message: string }) => (
  <div className="mt-5 flex min-h-24 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 text-center text-xs text-slate-400">
    <span className="inline-flex items-center gap-2">
      <AlertCircle size={14} /> {message}
    </span>
  </div>
);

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
