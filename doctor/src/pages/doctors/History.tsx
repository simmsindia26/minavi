
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock,
  Printer,
  User,
  Stethoscope,
  RefreshCw,
  Eye,
  X,
  Search,
  ClipboardList,
  Activity,
  Pill,
  HeartPulse,
  FileText,
  ChevronRight,
  Droplets,
  Thermometer,
  Weight,
  Ruler,
  Wind,
  CalendarCheck,
  Download,
} from "lucide-react";

import api from "../../api/axios";
import toast from "react-hot-toast";

/* ================= TYPES ================= */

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

interface Appointment {
  _id?: string;
  appointmentNumber?: string;
  tokenNumber?: number;
  appointmentDate?: string;
  appointmentTime?: string;
  consultationType?: string;
  priority?: string;
  status?: string;
}

interface Medicine {
  medicineName?: string;
  strength?: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  route?: string;
  foodTiming?: string;
  instructions?: string;
}

interface Prescription {
  _id?: string;
  prescriptionNo?: string;
  consultation?: string;
  diagnosis?: string[];
  medicines?: Medicine[];
  advice?: string;
  labTests?: string[];
  followUpDate?: string;
  notes?: string;
  createdAt?: string;
}

interface Consultation {
  _id: string;
  consultationNumber?: string;
  consultationCount?: number;
  createdAt?: string;
  completedAt?: string;

  diagnosis?: string | string[];
  chiefComplaint?: string;
  presentIllness?: string;
  pastHistory?: string;
  familyHistory?: string;
  examination?: string;
  notes?: string;
  advice?: string;

  followUpDate?: string;
  status?: string;

  patient?: Patient;
  appointment?: Appointment;
  prescription?: Prescription | null;

  vitals?: {
    height?: number;
    weight?: number;
    bmi?: number;
    temperature?: number;
    pulse?: number;
    respiration?: number;
    bloodPressure?: string;
    spo2?: number;
  };
}

/* ================= HELPERS ================= */

const formatDate = (date?: string) => {
  if (!date) return "-";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "-";

  return value.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDiagnosis = (
  diagnosis?: string | string[] | null
) => {
  if (!diagnosis) return "-";

  if (Array.isArray(diagnosis)) {
    return diagnosis.filter(Boolean).join(", ") || "-";
  }

  return diagnosis;
};

const getPatientName = (patient?: Patient) => {
  if (!patient) return "Unknown Patient";

  const name = [
    patient.firstName,
    patient.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return name || patient.patientId || "Unknown Patient";
};

/* ================= MAIN COMPONENT ================= */

const DoctorHistory = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [selectedConsultation, setSelectedConsultation] =
    useState<Consultation | null>(null);

  const [search, setSearch] = useState("");

  /* LOAD HISTORY */

  const loadHistory = useCallback(async (initial = true) => {
    try {
      if (initial) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      const response = await api.get("/doctor/history");
      const data = response.data?.data;

      setConsultations(Array.isArray(data) ? data : []);
    } catch (error: any) {
      console.error("History error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to load consultation history"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  /* PRINT PRESCRIPTION */

  const printPrescription = async (prescriptionId?: string) => {
    if (!prescriptionId) {
      toast.error("Prescription not available");
      return;
    }

    try {
      toast.loading("Preparing prescription...", {
        id: "prescription-print",
      });

      const response = await api.get(
        `/prescriptions/${prescriptionId}/print`,
        {
          responseType: "text",
        }
      );

      const html = response.data;

      if (!html) {
        throw new Error("Empty prescription response");
      }

      const blob = new Blob([html], {
        type: "text/html",
      });

      const url = URL.createObjectURL(blob);

      const printWindow = window.open(url, "_blank");

      if (!printWindow) {
        URL.revokeObjectURL(url);

        toast.error(
          "Please allow popups for this website",
          {
            id: "prescription-print",
          }
        );

        return;
      }

      toast.success("Prescription ready", {
        id: "prescription-print",
      });

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 10000);
    } catch (error: any) {
      console.error("Print prescription error:", error);

      toast.error(
        error?.response?.data?.message ||
          "Unable to print prescription",
        {
          id: "prescription-print",
        }
      );
    }
  };

  /* FILTER */

  const filteredConsultations = useMemo(() => {
    const value = search.trim().toLowerCase();

    if (!value) return consultations;

    return consultations.filter((item) => {
      const name = getPatientName(item.patient).toLowerCase();

      const patientId = (
        item.patient?.patientId || ""
      ).toLowerCase();

      const consultationNumber = (
        item.consultationNumber || ""
      ).toLowerCase();

      const diagnosis = formatDiagnosis(
        item.diagnosis
      ).toLowerCase();

      return (
        name.includes(value) ||
        patientId.includes(value) ||
        consultationNumber.includes(value) ||
        diagnosis.includes(value)
      );
    });
  }, [consultations, search]);

  const followUps = consultations.filter(
    (item) => Boolean(item.followUpDate)
  ).length;

  const prescriptions = consultations.filter(
    (item) => Boolean(item.prescription?._id)
  ).length;

  /* LOADING */

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-9 w-64 rounded-lg bg-slate-200" />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-28 rounded-2xl border border-slate-100 bg-white"
            />
          ))}
        </div>

        <div className="h-96 rounded-2xl border border-slate-100 bg-white" />
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-8">
      {/* HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600">
            <ClipboardList size={15} />
            Medical Records
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Consultation History
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Review previous consultations, clinical notes and prescriptions.
          </p>
        </div>

        <button
          type="button"
          onClick={() => loadHistory(false)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-600 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* SUMMARY */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Completed Consultations"
          value={consultations.length}
          icon={Stethoscope}
          color="blue"
          subtitle="Total consultation records"
        />

        <SummaryCard
          title="Follow Ups"
          value={followUps}
          icon={CalendarCheck}
          color="emerald"
          subtitle="Patients with follow-up dates"
        />

        <SummaryCard
          title="Prescriptions"
          value={prescriptions}
          icon={Pill}
          color="violet"
          subtitle="Prescriptions generated"
        />
      </div>

      {/* HISTORY TABLE */}

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Patient Consultation Records
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Previous patient visits and medical information.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            <FileText size={15} />
            {filteredConsultations.length} Records
          </div>
        </div>

        {/* SEARCH */}

        <div className="border-b border-slate-100 bg-slate-50/50 p-5">
          <div className="relative max-w-lg">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient, ID, consultation or diagnosis..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
            />
          </div>
        </div>

        {/* EMPTY STATE */}

        {filteredConsultations.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
              <Stethoscope size={30} />
            </div>

            <h3 className="mt-4 font-bold text-slate-800">
              No consultation history found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {search
                ? "Try another patient name, ID or diagnosis."
                : "Completed consultations will appear here."}
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="mt-4 text-sm font-semibold text-blue-600"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}

            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[950px] text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Consultation Date</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Diagnosis</th>
                    <th className="px-5 py-4">Medicines</th>
                    <th className="px-5 py-4">Follow Up</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredConsultations.map((item) => (
                    <tr
                      key={item._id}
                      className="transition hover:bg-blue-50/30"
                    >
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                          <CalendarDays
                            size={15}
                            className="text-blue-600"
                          />
                          {formatDate(item.createdAt)}
                        </div>

                        {item.appointment?.appointmentTime && (
                          <p className="mt-1 flex items-center gap-2 pl-5 text-xs text-slate-400">
                            <Clock size={12} />
                            {item.appointment.appointmentTime}
                          </p>
                        )}

                        {item.consultationNumber && (
                          <p className="mt-1 text-[10px] text-slate-400">
                            {item.consultationNumber}
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          <PatientAvatar />

                          <div>
                            <p className="text-sm font-bold text-slate-800">
                              {getPatientName(item.patient)}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              ID: {item.patient?.patientId || "-"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="max-w-xs px-5 py-5">
                        <p className="line-clamp-2 text-sm text-slate-600">
                          {formatDiagnosis(item.diagnosis)}
                        </p>
                      </td>

                      <td className="px-5 py-5">
                        {item.prescription?.medicines?.length ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                            <Pill size={13} />
                            {item.prescription.medicines.length} Medicines
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            None
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-5">
                        {item.followUpDate ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                            <CalendarDays size={13} />
                            {formatDate(item.followUpDate)}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            No follow-up
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() =>
                              setSelectedConsultation(item)
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye size={14} />
                            View
                          </button>

                          {item.prescription?._id && (
                            <button
                              onClick={() =>
                                printPrescription(
                                  item.prescription?._id
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                            >
                              <Printer size={14} />
                              Print
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE CARDS */}

            <div className="grid gap-4 p-4 sm:p-5 lg:hidden">
              {filteredConsultations.map((item) => (
                <div
                  key={item._id}
                  className="rounded-2xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <PatientAvatar />

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-slate-800">
                          {getPatientName(item.patient)}
                        </h3>

                        <p className="mt-1 text-xs text-slate-400">
                          ID: {item.patient?.patientId || "-"}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                      Completed
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4">
                    <MobileInfo
                      label="Date"
                      value={formatDate(item.createdAt)}
                    />

                    <MobileInfo
                      label="Diagnosis"
                      value={formatDiagnosis(item.diagnosis)}
                    />

                    <MobileInfo
                      label="Medicines"
                      value={
                        item.prescription?.medicines?.length
                          ? `${item.prescription.medicines.length} prescribed`
                          : "None"
                      }
                    />

                    <MobileInfo
                      label="Follow Up"
                      value={
                        item.followUpDate
                          ? formatDate(item.followUpDate)
                          : "No follow-up"
                      }
                    />
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() =>
                        setSelectedConsultation(item)
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50"
                    >
                      <Eye size={16} />
                      View Details
                    </button>

                    {item.prescription?._id && (
                      <button
                        onClick={() =>
                          printPrescription(
                            item.prescription?._id
                          )
                        }
                        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700"
                      >
                        <Printer size={16} />
                        Print
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {filteredConsultations.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-3.5">
            <p className="text-xs text-slate-500">
              Showing {filteredConsultations.length} of {consultations.length} consultation records
            </p>
          </div>
        )}
      </section>

      {/* CONSULTATION DETAILS MODAL */}

      {selectedConsultation && (
        <ConsultationModal
          consultation={selectedConsultation}
          onClose={() => setSelectedConsultation(null)}
          onPrint={printPrescription}
        />
      )}
    </div>
  );
};

/* ================= SUMMARY CARD ================= */

const SummaryCard = ({
  title,
  value,
  icon: Icon,
  color,
  subtitle,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color: "blue" | "emerald" | "violet";
  subtitle: string;
}) => {
  const colors = {
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-600",
      line: "bg-blue-500",
    },
    emerald: {
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      line: "bg-emerald-500",
    },
    violet: {
      bg: "bg-violet-50",
      text: "text-violet-600",
      line: "bg-violet-500",
    },
  };

  const theme = colors[color];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div
        className={`absolute left-0 top-0 h-full w-1 ${theme.line}`}
      />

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
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${theme.bg} ${theme.text}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
};

/* ================= PATIENT AVATAR ================= */

const PatientAvatar = () => (
  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
    <User size={18} />
  </div>
);

/* ================= MOBILE INFO ================= */

const MobileInfo = ({
  label,
  value,
}: {
  label: string;
  value?: string;
}) => (
  <div className="flex items-start justify-between gap-3">
    <span className="shrink-0 text-xs text-slate-400">
      {label}
    </span>

    <span className="text-right text-xs font-semibold text-slate-700">
      {value || "-"}
    </span>
  </div>
);

/* ================= CONSULTATION MODAL ================= */

const ConsultationModal = ({
  consultation,
  onClose,
  onPrint,
}: {
  consultation: Consultation;
  onClose: () => void;
  onPrint: (id?: string) => void;
}) => {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* MODAL HEADER */}

        <div className="flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Stethoscope size={14} />
              Medical Record
            </div>

            <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              Consultation Details
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              {consultation.consultationNumber || "Consultation"}
            </p>
          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <X size={19} />
          </button>
        </div>

        {/* MODAL CONTENT */}

        <div className="space-y-6 overflow-y-auto p-5 sm:p-7">
          {/* PATIENT INFORMATION */}

          <Section title="Patient Information" icon={User}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Detail
                label="Patient Name"
                value={getPatientName(consultation.patient)}
              />

              <Detail
                label="Patient ID"
                value={consultation.patient?.patientId}
              />

              <Detail
                label="Mobile"
                value={consultation.patient?.mobile}
              />

              <Detail
                label="Age"
                value={consultation.patient?.age?.toString()}
              />

              <Detail
                label="Gender"
                value={consultation.patient?.gender}
              />

              <Detail
                label="Blood Group"
                value={consultation.patient?.bloodGroup}
              />
            </div>
          </Section>

          {/* APPOINTMENT */}

          <Section title="Appointment Information" icon={CalendarDays}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Detail
                label="Appointment No"
                value={consultation.appointment?.appointmentNumber}
              />

              <Detail
                label="Token"
                value={consultation.appointment?.tokenNumber?.toString()}
              />

              <Detail
                label="Time"
                value={consultation.appointment?.appointmentTime}
              />

              <Detail
                label="Type"
                value={consultation.appointment?.consultationType}
              />
            </div>
          </Section>

          {/* VITALS */}

          {consultation.vitals && (
            <Section title="Patient Vitals" icon={HeartPulse}>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Vital
                  label="Height"
                  value={consultation.vitals.height}
                  unit="cm"
                  icon={Ruler}
                />

                <Vital
                  label="Weight"
                  value={consultation.vitals.weight}
                  unit="kg"
                  icon={Weight}
                />

                <Vital
                  label="BMI"
                  value={consultation.vitals.bmi}
                  icon={Activity}
                />

                <Vital
                  label="Temperature"
                  value={consultation.vitals.temperature}
                  unit="°F"
                  icon={Thermometer}
                />

                <Vital
                  label="Pulse"
                  value={consultation.vitals.pulse}
                  unit="bpm"
                  icon={HeartPulse}
                />

                <Vital
                  label="Respiration"
                  value={consultation.vitals.respiration}
                  unit="/min"
                  icon={Wind}
                />

                <Vital
                  label="Blood Pressure"
                  value={consultation.vitals.bloodPressure}
                  unit="mmHg"
                  icon={Activity}
                />

                <Vital
                  label="SpO₂"
                  value={consultation.vitals.spo2}
                  unit="%"
                  icon={Droplets}
                />
              </div>
            </Section>
          )}

          {/* CLINICAL INFORMATION */}

          <Section title="Clinical Information" icon={ClipboardList}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Detail
                label="Chief Complaint"
                value={consultation.chiefComplaint}
              />

              <Detail
                label="Diagnosis"
                value={formatDiagnosis(consultation.diagnosis)}
              />

              <Detail
                label="Present Illness"
                value={consultation.presentIllness}
              />

              <Detail
                label="Past History"
                value={consultation.pastHistory}
              />

              <Detail
                label="Family History"
                value={consultation.familyHistory}
              />

              <Detail
                label="Examination"
                value={consultation.examination}
              />
            </div>
          </Section>

          {/* NOTES AND ADVICE */}

          {(consultation.notes || consultation.advice) && (
            <Section title="Doctor's Notes & Advice" icon={FileText}>
              <div className="grid gap-3 sm:grid-cols-2">
                <Detail
                  label="Doctor Notes"
                  value={consultation.notes}
                />

                <Detail
                  label="Doctor's Advice"
                  value={consultation.advice}
                />
              </div>
            </Section>
          )}

          {/* FOLLOW UP */}

          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-600">
                <CalendarCheck size={20} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                  Follow-up Schedule
                </p>

                <p className="mt-1 text-lg font-bold text-emerald-800">
                  {consultation.followUpDate
                    ? formatDate(consultation.followUpDate)
                    : "No follow-up scheduled"}
                </p>
              </div>
            </div>
          </div>

          {/* PRESCRIPTION */}

          {consultation.prescription && (
            <PrescriptionSection
              prescription={consultation.prescription}
              onPrint={onPrint}
            />
          )}
        </div>

        {/* FOOTER */}

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-7">
          <p className="hidden text-xs text-slate-400 sm:block">
            Minavi Health Care · Medical Record
          </p>

          <button
            onClick={onClose}
            className="ml-auto rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= SECTION ================= */

const Section = ({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) => (
  <section>
    <div className="mb-4 flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon size={16} />
      </div>

      <h3 className="text-sm font-bold text-slate-900">
        {title}
      </h3>
    </div>

    {children}
  </section>
);

/* ================= DETAIL ================= */

const Detail = ({
  label,
  value,
}: {
  label: string;
  value?: string | null;
}) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
    <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
      {label}
    </p>

    <p className="whitespace-pre-wrap break-words text-sm font-medium leading-6 text-slate-700">
      {value || "-"}
    </p>
  </div>
);

/* ================= VITAL ================= */

const Vital = ({
  label,
  value,
  unit,
  icon: Icon,
}: {
  label: string;
  value?: string | number;
  unit?: string;
  icon: React.ElementType;
}) => {
  const hasValue =
    value !== undefined &&
    value !== null &&
    value !== "";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="flex items-center gap-2 text-slate-400">
        <Icon size={14} />
        <p className="text-[10px] font-bold uppercase tracking-wider">
          {label}
        </p>
      </div>

      <p className="mt-2 text-lg font-bold text-slate-800">
        {hasValue ? value : "-"}
        {hasValue && unit ? (
          <span className="ml-1 text-xs font-medium text-slate-400">
            {unit}
          </span>
        ) : null}
      </p>
    </div>
  );
};

/* ================= PRESCRIPTION ================= */

const PrescriptionSection = ({
  prescription,
  onPrint,
}: {
  prescription: Prescription;
  onPrint: (id?: string) => void;
}) => (
  <Section title="Prescription Details" icon={Pill}>
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs text-slate-400">
            Prescription Number
          </p>

          <p className="mt-1 font-bold text-slate-800">
            {prescription.prescriptionNo || "-"}
          </p>
        </div>

        {prescription._id && (
          <button
            onClick={() => onPrint(prescription._id)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-blue-700"
          >
            <Printer size={15} />
            Print Prescription
          </button>
        )}
      </div>

      {/* MEDICINES */}

      {prescription.medicines?.length ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-4 py-3">Medicine</th>
                <th className="px-4 py-3">Strength</th>
                <th className="px-4 py-3">Dosage</th>
                <th className="px-4 py-3">Frequency</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Food Timing</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {prescription.medicines.map((medicine, index) => (
                <tr key={index}>
                  <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                    {medicine.medicineName || "-"}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-600">
                    {medicine.strength || "-"}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-600">
                    {medicine.dosage || "-"}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-600">
                    {medicine.frequency || "-"}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-600">
                    {medicine.duration || "-"}
                  </td>

                  <td className="px-4 py-3 text-sm text-slate-600">
                    {medicine.foodTiming || "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="p-5 text-sm text-slate-400">
          No medicines prescribed.
        </div>
      )}

      {/* EXTRA INFORMATION */}

      <div className="space-y-4 border-t border-slate-100 p-4">
        {prescription.advice && (
          <Detail
            label="Prescription Advice"
            value={prescription.advice}
          />
        )}

        {prescription.notes && (
          <Detail
            label="Prescription Notes"
            value={prescription.notes}
          />
        )}

        {prescription.labTests?.length ? (
          <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Laboratory Tests
            </p>

            <div className="flex flex-wrap gap-2">
              {prescription.labTests.map((test, index) => (
                <span
                  key={index}
                  className="rounded-lg border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-blue-700"
                >
                  {test}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  </Section>
);

export default DoctorHistory;
