
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  Users,
  ClipboardCheck,
  Search,
  RefreshCw,
  Play,
  ArrowUpRight,
  UserRound,
  Stethoscope,
  AlertCircle,
  Activity,
  Filter,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Patient {
  _id?: string;
  patientId?: string;
  firstName?: string;
  lastName?: string;
  mobile?: string;
  age?: number;
  gender?: string;
  bloodGroup?: string;
}

interface Doctor {
  _id?: string;
  doctorId?: string;
  firstName?: string;
  lastName?: string;
}

interface Appointment {
  _id: string;
  appointmentNumber?: string;
  tokenNumber?: number;
  patient: Patient | string;
  doctor?: Doctor | string;
  department?: string;
  appointmentDate: string;
  appointmentTime: string;
  slot?: string;
  consultationType?: string;
  priority?: string;
  status: string;
  source?: string;
  paymentStatus?: string;
  reason?: string;
  remarks?: string;
  consultationStartedAt?: string;
  consultationCompletedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface Consultation {
  _id: string;
  consultationNumber?: string;
  consultationCount?: number;
  status?: string;
}

const getPatientName = (patient: Appointment["patient"]) => {
  if (!patient || typeof patient === "string") {
    return "Unknown Patient";
  }

  return `${patient.firstName || ""} ${patient.lastName || ""}`.trim() ||
    "Unknown Patient";
};

const getPatientId = (patient: Appointment["patient"]) => {
  if (!patient || typeof patient === "string") return "-";
  return patient.patientId || "-";
};

const getPatientAge = (patient: Appointment["patient"]) => {
  if (!patient || typeof patient === "string") return "-";
  return patient.age !== undefined ? `${patient.age} yrs` : "-";
};

const formatDate = (date?: string) => {
  if (!date) return "-";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "-";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status: string) => {
  const styles: Record<string, string> = {
    BOOKED: "bg-blue-50 text-blue-700 ring-blue-200",
    CONFIRMED: "bg-indigo-50 text-indigo-700 ring-indigo-200",
    CHECKED_IN: "bg-purple-50 text-purple-700 ring-purple-200",
    WAITING: "bg-amber-50 text-amber-700 ring-amber-200",
    IN_CONSULTATION: "bg-violet-50 text-violet-700 ring-violet-200",
    COMPLETED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    POSTPONED: "bg-orange-50 text-orange-700 ring-orange-200",
    RESCHEDULED: "bg-orange-50 text-orange-700 ring-orange-200",
    CANCELLED: "bg-rose-50 text-rose-700 ring-rose-200",
    NO_SHOW: "bg-slate-100 text-slate-600 ring-slate-200",
  };

  return styles[status] || "bg-slate-100 text-slate-600 ring-slate-200";
};

const getPriorityClass = (priority?: string) => {
  if (priority === "EMERGENCY") {
    return "bg-rose-50 text-rose-700";
  }

  if (priority === "URGENT") {
    return "bg-orange-50 text-orange-700";
  }

  return "bg-slate-100 text-slate-600";
};

const Appointments = () => {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [startingId, setStartingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const loadAppointments = useCallback(async (showLoader = true) => {
    try {
      if (showLoader) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      const response = await api.get("/doctor/appointments");
      const data = response.data?.data;

      if (Array.isArray(data)) {
        setAppointments(data);
      } else if (Array.isArray(data?.appointments)) {
        setAppointments(data.appointments);
      } else {
        setAppointments([]);
      }
    } catch (error: any) {
      console.error("Doctor appointments error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load appointments"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const startConsultation = async (appointmentId: string) => {
    if (!appointmentId) {
      toast.error("Invalid appointment");
      return;
    }

    try {
      setStartingId(appointmentId);

      const response = await api.post(
        "/doctor/consultations",
        { appointmentId }
      );

      const consultation: Consultation | undefined =
        response.data?.data;

      if (!consultation?._id) {
        toast.error("Consultation was not created");
        return;
      }

      navigate(`/doctor/consultations/${consultation._id}`);
    } catch (error: any) {
      console.error("Start consultation error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to start consultation"
      );
    } finally {
      setStartingId(null);
    }
  };

  const openConsultation = async (appointment: Appointment) => {
    await startConsultation(appointment._id);
  };

  const filteredAppointments = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return appointments
      .filter((appointment) => {
        const patientName = getPatientName(
          appointment.patient
        ).toLowerCase();

        const patientId = getPatientId(
          appointment.patient
        ).toLowerCase();

        const appointmentNumber = (
          appointment.appointmentNumber || ""
        ).toLowerCase();

        const matchesSearch =
          !searchValue ||
          patientName.includes(searchValue) ||
          patientId.includes(searchValue) ||
          appointmentNumber.includes(searchValue);

        const matchesStatus =
          statusFilter === "ALL" ||
          appointment.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(
          `${a.appointmentDate}T${a.appointmentTime || "00:00"}`
        ).getTime();

        const dateB = new Date(
          `${b.appointmentDate}T${b.appointmentTime || "00:00"}`
        ).getTime();

        return dateA - dateB;
      });
  }, [appointments, search, statusFilter]);

  const total = appointments.length;

  const waiting = appointments.filter((item) =>
    ["WAITING", "CHECKED_IN"].includes(item.status)
  ).length;

  const inConsultation = appointments.filter(
    (item) => item.status === "IN_CONSULTATION"
  ).length;

  const completed = appointments.filter(
    (item) => item.status === "COMPLETED"
  ).length;

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-56 rounded-lg bg-slate-200" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 rounded-2xl bg-white border border-slate-100"
            />
          ))}
        </div>
        <div className="h-96 rounded-2xl bg-white border border-slate-100" />
      </div>
    );
  }

  const summary = [
    {
      title: "Total Appointments",
      value: total,
      icon: CalendarDays,
      bg: "bg-blue-50",
      color: "text-blue-600",
      line: "bg-blue-500",
    },
    {
      title: "Waiting Patients",
      value: waiting,
      icon: Clock3,
      bg: "bg-amber-50",
      color: "text-amber-600",
      line: "bg-amber-500",
    },
    {
      title: "In Consultation",
      value: inConsultation,
      icon: Activity,
      bg: "bg-violet-50",
      color: "text-violet-600",
      line: "bg-violet-500",
    },
    {
      title: "Completed",
      value: completed,
      icon: ClipboardCheck,
      bg: "bg-emerald-50",
      color: "text-emerald-600",
      line: "bg-emerald-500",
    },
  ];

  return (
    <div className="space-y-7 pb-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
            <Stethoscope size={15} />
            Doctor Workspace
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Appointments
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Manage your patient appointments and consultations.
          </p>
        </div>

        <button
          onClick={() => loadAppointments(false)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`absolute left-0 top-0 h-full w-1 ${item.line}`}
              />

              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold text-slate-900">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    Appointment records
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                >
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* APPOINTMENT LIST */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Appointment Records
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Review patient details and consultation status.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            <Users size={15} />
            {filteredAppointments.length} Records
          </div>
        </div>

        {/* FILTERS */}
        <div className="grid gap-4 border-b border-slate-100 bg-slate-50/50 p-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Search patients
            </label>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Name, patient ID or appointment number"
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
              Filter by status
            </label>

            <div className="relative">
              <Filter
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm font-medium text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
              >
                <option value="ALL">All Appointments</option>
                <option value="BOOKED">Booked</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CHECKED_IN">Checked In</option>
                <option value="WAITING">Waiting</option>
                <option value="IN_CONSULTATION">
                  In Consultation
                </option>
                <option value="COMPLETED">Completed</option>
                <option value="POSTPONED">Postponed</option>
                <option value="RESCHEDULED">Rescheduled</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="NO_SHOW">No Show</option>
              </select>
            </div>
          </div>
        </div>

        {/* EMPTY STATE */}
        {filteredAppointments.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
              <CalendarDays size={30} />
            </div>

            <h3 className="mt-4 font-bold text-slate-800">
              No appointments found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              No records match your current search or status filter.
            </p>

            {(search || statusFilter !== "ALL") && (
              <button
                onClick={() => {
                  setSearch("");
                  setStatusFilter("ALL");
                }}
                className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[1050px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Token</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Appointment</th>
                    <th className="px-5 py-4">Type</th>
                    <th className="px-5 py-4">Priority</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredAppointments.map((appointment) => (
                    <AppointmentRow
                      key={appointment._id}
                      appointment={appointment}
                      startingId={startingId}
                      onStart={startConsultation}
                      onOpen={openConsultation}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE / TABLET CARDS */}
            <div className="grid gap-4 p-4 sm:p-5 lg:hidden">
              {filteredAppointments.map((appointment) => (
                <AppointmentMobileCard
                  key={appointment._id}
                  appointment={appointment}
                  startingId={startingId}
                  onStart={startConsultation}
                  onOpen={openConsultation}
                />
              ))}
            </div>
          </>
        )}

        {/* FOOTER */}
        {filteredAppointments.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Showing {filteredAppointments.length} of {total} appointments
            </p>

            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("ALL");
              }}
              className="self-start text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

/* APPOINTMENT TABLE ROW */

const AppointmentRow = ({
  appointment,
  startingId,
  onStart,
  onOpen,
}: {
  appointment: Appointment;
  startingId: string | null;
  onStart: (id: string) => void;
  onOpen: (appointment: Appointment) => void;
}) => {
  const isStarting = startingId === appointment._id;

  const canStart = [
    "BOOKED",
    "CONFIRMED",
    "CHECKED_IN",
    "WAITING",
  ].includes(appointment.status);

  const inConsultation =
    appointment.status === "IN_CONSULTATION";

  const completed = appointment.status === "COMPLETED";

  const cancelled = [
    "CANCELLED",
    "NO_SHOW",
  ].includes(appointment.status);

  return (
    <tr className="transition hover:bg-blue-50/30">
      <td className="px-5 py-5">
        <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1.5 text-sm font-bold text-slate-700">
          #{appointment.tokenNumber ?? "-"}
        </span>

        {appointment.appointmentNumber && (
          <p className="mt-1.5 text-[10px] text-slate-400">
            {appointment.appointmentNumber}
          </p>
        )}
      </td>

      <td className="px-5 py-5">
        <PatientInfo patient={appointment.patient} />
      </td>

      <td className="px-5 py-5">
        <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Clock3 size={14} className="text-blue-500" />
          {appointment.appointmentTime}
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {formatDate(appointment.appointmentDate)}
        </p>

        <p className="mt-1 text-[11px] text-slate-400">
          {appointment.department || "General"}
        </p>
      </td>

      <td className="px-5 py-5">
        <span className="text-xs font-semibold text-slate-600">
          {(appointment.consultationType || "NEW").replaceAll("_", " ")}
        </span>
      </td>

      <td className="px-5 py-5">
        <PriorityBadge priority={appointment.priority} />
      </td>

      <td className="px-5 py-5">
        <StatusBadge status={appointment.status} />
      </td>

      <td className="px-5 py-5 text-right">
        {canStart && (
          <button
            onClick={() => onStart(appointment._id)}
            disabled={isStarting}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
          >
            <Play size={13} />
            {isStarting ? "Opening..." : "Start"}
          </button>
        )}

        {inConsultation && (
          <button
            onClick={() => onOpen(appointment)}
            disabled={isStarting}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-3.5 py-2.5 text-xs font-bold text-white transition hover:bg-violet-700 disabled:opacity-50"
          >
            <ArrowUpRight size={14} />
            {isStarting ? "Opening..." : "Continue"}
          </button>
        )}

        {completed && (
          <button
            onClick={() => onOpen(appointment)}
            disabled={isStarting}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-slate-600 transition hover:border-blue-200 hover:text-blue-600 disabled:opacity-50"
          >
            <ClipboardCheck size={14} />
            {isStarting ? "Opening..." : "View"}
          </button>
        )}

        {cancelled && (
          <span className="text-xs font-medium text-slate-400">
            No action
          </span>
        )}
      </td>
    </tr>
  );
};

/* MOBILE APPOINTMENT CARD */

const AppointmentMobileCard = ({
  appointment,
  startingId,
  onStart,
  onOpen,
}: {
  appointment: Appointment;
  startingId: string | null;
  onStart: (id: string) => void;
  onOpen: (appointment: Appointment) => void;
}) => {
  const isStarting = startingId === appointment._id;

  const canStart = [
    "BOOKED",
    "CONFIRMED",
    "CHECKED_IN",
    "WAITING",
  ].includes(appointment.status);

  const inConsultation =
    appointment.status === "IN_CONSULTATION";

  const completed = appointment.status === "COMPLETED";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <PatientInfo patient={appointment.patient} />

        <StatusBadge status={appointment.status} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 rounded-xl bg-slate-50 p-4">
        <Info
          label="Token"
          value={`#${appointment.tokenNumber ?? "-"}`}
        />

        <Info
          label="Time"
          value={appointment.appointmentTime}
        />

        <Info
          label="Date"
          value={formatDate(appointment.appointmentDate)}
        />

        <Info
          label="Type"
          value={appointment.consultationType || "NEW"}
        />

        <Info
          label="Department"
          value={appointment.department || "General"}
        />

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Priority
          </p>
          <div className="mt-1">
            <PriorityBadge priority={appointment.priority} />
          </div>
        </div>
      </div>

      {canStart && (
        <button
          onClick={() => onStart(appointment._id)}
          disabled={isStarting}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          <Play size={16} />
          {isStarting ? "Opening Consultation..." : "Start Consultation"}
        </button>
      )}

      {inConsultation && (
        <button
          onClick={() => onOpen(appointment)}
          disabled={isStarting}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          <ArrowUpRight size={16} />
          {isStarting ? "Opening..." : "Continue Consultation"}
        </button>
      )}

      {completed && (
        <button
          onClick={() => onOpen(appointment)}
          disabled={isStarting}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <ClipboardCheck size={16} />
          {isStarting ? "Opening..." : "View Consultation"}
        </button>
      )}
    </div>
  );
};

/* PATIENT INFORMATION */

const PatientInfo = ({
  patient,
}: {
  patient: Appointment["patient"];
}) => {
  const isObject = patient && typeof patient !== "string";

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <UserRound size={18} />
      </div>

      <div className="min-w-0">
        <p className="max-w-[180px] truncate text-sm font-bold text-slate-800">
          {getPatientName(patient)}
        </p>

        <p className="mt-1 text-[11px] text-slate-400">
          ID: {getPatientId(patient)}
        </p>

        <p className="mt-1 text-[11px] text-slate-500">
          {getPatientAge(patient)}
          {isObject && patient.gender ? ` • ${patient.gender}` : ""}
        </p>
      </div>
    </div>
  );
};

/* STATUS BADGE */

const StatusBadge = ({ status }: { status: string }) => {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ring-inset ${getStatusClass(
        status
      )}`}
    >
      {status.replaceAll("_", " ")}
    </span>
  );
};

/* PRIORITY BADGE */

const PriorityBadge = ({ priority }: { priority?: string }) => {
  const value = priority || "NORMAL";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold ${getPriorityClass(
        value
      )}`}
    >
      {(value === "URGENT" || value === "EMERGENCY") && (
        <AlertCircle size={12} />
      )}
      {value}
    </span>
  );
};

/* INFO */

const Info = ({
  label,
  value,
}: {
  label: string;
  value: any;
}) => {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-1 truncate text-sm font-semibold text-slate-800">
        {value || "-"}
      </p>
    </div>
  );
};

export default Appointments;
