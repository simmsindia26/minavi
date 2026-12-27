
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  User,
  Stethoscope,
  Eye,
  Printer,
  X,
  Pill,
  RefreshCw,
  AlertCircle,
  FileText,
  Activity,
  FlaskConical,
  Phone,
  ClipboardList,
  CheckCircle2,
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
}

interface Doctor {
  _id?: string;
  doctorId?: string;
  firstName?: string;
  lastName?: string;
  specialization?: string;
  qualification?: string;
  registrationNumber?: string;
}

interface Remedy {
  _id?: string;
  name?: string;
  potency?: string;
  dose?: string;
  frequency?: string;
  duration?: string;
  reasonForSelection?: string;
  instructions?: string;
}

interface MotherTincture {
  _id?: string;
  name?: string;
  dose?: string;
  frequency?: string;
  duration?: string;
  reasonForSelection?: string;
  instructions?: string;
}

interface Consultation {
  _id: string;
  consultationNumber?: string;
  consultationCount?: number;
  patient?: Patient | null;
  doctor?: Doctor | null;
  diagnosis?: string | string[];
  advice?: string;
  notes?: string;
  remedies?: Remedy[];
  motherTinctures?: MotherTincture[];
  followUpDate?: string;
  consultationDate?: string;
  completedAt?: string;
  createdAt?: string;
  status?: string;
}

const getName = (
  person?: { firstName?: string; lastName?: string } | null
) => {
  if (!person) return "N/A";
  return `${person.firstName || ""} ${person.lastName || ""}`.trim() || "N/A";
};

const formatDate = (date?: string | null) => {
  if (!date) return "N/A";
  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "N/A";

  return value.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const escapeHtml = (value: unknown) =>
  String(value ?? "-")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const getDiagnosis = (diagnosis?: string | string[]) => {
  if (Array.isArray(diagnosis)) return diagnosis.join(", ");
  return diagnosis || "Not specified";
};

const getMedicineCount = (item: Consultation) =>
  (item.remedies?.length || 0) +
  (item.motherTinctures?.length || 0);

const getStatusStyle = (status?: string) => {
  switch (status) {
    case "COMPLETED":
      return "bg-emerald-50 text-emerald-700 ring-emerald-100";
    case "DRAFT":
      return "bg-amber-50 text-amber-700 ring-amber-100";
    case "IN_PROGRESS":
      return "bg-blue-50 text-blue-700 ring-blue-100";
    default:
      return "bg-slate-100 text-slate-600 ring-slate-200";
  }
};

export default function Prescriptions() {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selected, setSelected] = useState<Consultation | null>(null);

  const fetchConsultations = async () => {
    try {
      setLoading(true);

      const response = await api.get("/consultations");
      const payload = response.data;

      const records: Consultation[] = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.data)
          ? payload.data
          : Array.isArray(payload?.data?.data)
            ? payload.data.data
            : Array.isArray(payload?.consultations)
              ? payload.consultations
              : [];

      const prescriptionRecords = records.filter((item) => {
        const hasRemedies =
          Array.isArray(item.remedies) && item.remedies.length > 0;

        const hasTinctures =
          Array.isArray(item.motherTinctures) &&
          item.motherTinctures.length > 0;

        return hasRemedies || hasTinctures;
      });

      setConsultations(prescriptionRecords);
    } catch (error: any) {
      console.error("FETCH CONSULTATIONS ERROR:", error);
      toast.error(
        error?.response?.data?.message ||
          "Unable to load consultation prescriptions"
      );
      setConsultations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  const completedCount = consultations.filter(
    (item) => item.status === "COMPLETED"
  ).length;

  const totalRemedies = consultations.reduce(
    (sum, item) => sum + (item.remedies?.length || 0),
    0
  );

  const totalTinctures = consultations.reduce(
    (sum, item) => sum + (item.motherTinctures?.length || 0),
    0
  );

  const filteredConsultations = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return consultations.filter((item) => {
      const medicineNames = [
        ...(item.remedies || []).map((medicine) => medicine.name || ""),
        ...(item.motherTinctures || []).map(
          (medicine) => medicine.name || ""
        ),
      ].join(" ");

      const searchable = [
        item.consultationNumber,
        item.patient?.patientId,
        item.patient?.mobile,
        getName(item.patient),
        getName(item.doctor),
        medicineNames,
        getDiagnosis(item.diagnosis),
      ];

      const matchesSearch =
        !keyword ||
        searchable.some((value) =>
          String(value || "").toLowerCase().includes(keyword)
        );

      const matchesStatus =
        statusFilter === "ALL" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [consultations, search, statusFilter]);

  const handlePrint = (item: Consultation) => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      toast.error("Please allow pop-ups to print");
      return;
    }

    const remediesRows = (item.remedies || [])
      .map(
        (medicine) => `
          <tr>
            <td>${escapeHtml(medicine.name)}</td>
            <td>${escapeHtml(medicine.potency)}</td>
            <td>${escapeHtml(medicine.dose)}</td>
            <td>${escapeHtml(medicine.frequency)}</td>
            <td>${escapeHtml(medicine.duration)}</td>
            <td>${escapeHtml(medicine.instructions)}</td>
          </tr>
        `
      )
      .join("");

    const tinctureRows = (item.motherTinctures || [])
      .map(
        (medicine) => `
          <tr>
            <td>${escapeHtml(medicine.name)}</td>
            <td>${escapeHtml(medicine.dose)}</td>
            <td>${escapeHtml(medicine.frequency)}</td>
            <td>${escapeHtml(medicine.duration)}</td>
            <td>${escapeHtml(medicine.instructions)}</td>
          </tr>
        `
      )
      .join("");

    const doctorName = getName(item.doctor);
    const patientName = getName(item.patient);

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8" />
        <title>Prescription - ${escapeHtml(item.consultationNumber)}</title>
        <style>
          * { box-sizing: border-box; }
          body {
            font-family: Arial, sans-serif;
            color: #1e293b;
            padding: 35px;
            line-height: 1.5;
          }
          h1 { color: #1d4ed8; margin-bottom: 4px; }
          h2 { color: #1d4ed8; margin-top: 28px; font-size: 18px; }
          .muted { color: #64748b; }
          .section {
            border: 1px solid #e2e8f0;
            padding: 15px;
            border-radius: 8px;
            margin-top: 12px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 12px;
          }
          th, td {
            border: 1px solid #e2e8f0;
            padding: 10px;
            font-size: 12px;
            text-align: left;
          }
          th { background: #eff6ff; color: #1e40af; }
          .print-button {
            padding: 10px 20px;
            border: 0;
            background: #2563eb;
            color: white;
            border-radius: 6px;
            cursor: pointer;
            margin-bottom: 20px;
          }
          @media print {
            .print-button { display: none; }
            body { padding: 10px; }
          }
        </style>
      </head>
      <body>
        <button class="print-button" onclick="window.print()">
          Print Prescription
        </button>

        <h1>MINAVI HEALTH CARE</h1>
        <p class="muted">Patient Prescription</p>

        <div class="section">
          <strong>Consultation No:</strong>
          ${escapeHtml(item.consultationNumber)}<br />
          <strong>Date:</strong>
          ${formatDate(item.consultationDate || item.createdAt)}<br />
          <strong>Status:</strong>
          ${escapeHtml(item.status)}
        </div>

        <h2>Patient Details</h2>
        <div class="section">
          <strong>Name:</strong> ${escapeHtml(patientName)}<br />
          <strong>Patient ID:</strong> ${escapeHtml(item.patient?.patientId)}<br />
          <strong>Mobile:</strong> ${escapeHtml(item.patient?.mobile)}
        </div>

        <h2>Doctor Details</h2>
        <div class="section">
          <strong>Doctor:</strong> ${escapeHtml(doctorName)}<br />
          <strong>Specialization:</strong>
          ${escapeHtml(item.doctor?.specialization)}
        </div>

        <h2>Diagnosis</h2>
        <div class="section">
          ${escapeHtml(getDiagnosis(item.diagnosis))}
        </div>

        <h2>Remedies</h2>
        <table>
          <thead>
            <tr>
              <th>Remedy</th>
              <th>Potency</th>
              <th>Dose</th>
              <th>Frequency</th>
              <th>Duration</th>
              <th>Instructions</th>
            </tr>
          </thead>
          <tbody>
            ${
              remediesRows ||
              "<tr><td colspan='6'>No remedies prescribed</td></tr>"
            }
          </tbody>
        </table>

        <h2>Mother Tinctures</h2>
        <table>
          <thead>
            <tr>
              <th>Mother Tincture</th>
              <th>Dose</th>
              <th>Frequency</th>
              <th>Duration</th>
              <th>Instructions</th>
            </tr>
          </thead>
          <tbody>
            ${
              tinctureRows ||
              "<tr><td colspan='5'>No mother tinctures prescribed</td></tr>"
            }
          </tbody>
        </table>

        <h2>Advice</h2>
        <div class="section">
          ${escapeHtml(item.advice || "No advice provided")}
        </div>

        <h2>Follow-up Date</h2>
        <div class="section">
          ${formatDate(item.followUpDate)}
        </div>

        <h2>Notes</h2>
        <div class="section">
          ${escapeHtml(item.notes || "No notes")}
        </div>

        <br /><br />
        <strong>${escapeHtml(doctorName)}</strong><br />
        ${escapeHtml(item.doctor?.specialization)}
      </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
  };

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
    icon: React.ElementType;
    color: string;
    bg: string;
    subtitle: string;
  }) => (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-800">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${bg} ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <FileText size={14} />
            Medical Records
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Prescriptions
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and review prescriptions generated from doctor consultations.
          </p>
        </div>

        <button
          onClick={fetchConsultations}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Prescriptions"
          value={consultations.length}
          icon={FileText}
          color="text-blue-600"
          bg="bg-blue-50"
          subtitle="Records with prescribed medicines"
        />
        <StatCard
          title="Total Remedies"
          value={totalRemedies}
          icon={Pill}
          color="text-indigo-600"
          bg="bg-indigo-50"
          subtitle="Prescribed remedies"
        />
        <StatCard
          title="Mother Tinctures"
          value={totalTinctures}
          icon={FlaskConical}
          color="text-violet-600"
          bg="bg-violet-50"
          subtitle="Prescribed tinctures"
        />
        <StatCard
          title="Completed"
          value={completedCount}
          icon={CheckCircle2}
          color="text-emerald-600"
          bg="bg-emerald-50"
          subtitle="Completed consultations"
        />
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <ClipboardList size={18} className="text-blue-600" />
          <h2 className="font-semibold text-slate-800">
            Prescription Records
          </h2>
          <span className="ml-auto rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
            {filteredConsultations.length} Records
          </span>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search patient, doctor, consultation or medicine..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
          >
            <option value="ALL">All Status</option>
            <option value="COMPLETED">Completed</option>
            <option value="DRAFT">Draft</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="rounded-2xl bg-blue-50 p-4">
              <RefreshCw size={28} className="animate-spin text-blue-600" />
            </div>
            <p className="mt-4 text-sm font-medium text-slate-600">
              Loading prescriptions...
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Please wait while records are being fetched.
            </p>
          </div>
        ) : filteredConsultations.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
            <div className="rounded-2xl bg-slate-100 p-5 text-slate-400">
              <AlertCircle size={30} />
            </div>
            <h3 className="mt-4 font-semibold text-slate-700">
              No prescriptions found
            </h3>
            <p className="mt-1 max-w-md text-sm text-slate-500">
              No consultations containing prescribed remedies or mother
              tinctures match your search.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("ALL");
                fetchConsultations();
              }}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Clear Filters & Reload
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="border-b border-slate-100 bg-slate-50/80">
                  <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4">Consultation</th>
                    <th className="px-5 py-4">Patient</th>
                    <th className="px-5 py-4">Doctor</th>
                    <th className="px-5 py-4">Medicines</th>
                    <th className="px-5 py-4">Date</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredConsultations.map((item) => (
                    <tr
                      key={item._id}
                      className="group transition hover:bg-blue-50/30"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-bold text-slate-800">
                          {item.consultationNumber || "N/A"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          ID: {item._id.slice(-8)}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <User size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700">
                              {getName(item.patient)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.patient?.patientId ||
                                item.patient?.mobile ||
                                "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <Stethoscope size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700">
                              {getName(item.doctor)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.doctor?.specialization || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="text-sm font-bold text-slate-700">
                          {getMedicineCount(item)} Items
                        </p>
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700">
                            {item.remedies?.length || 0} Remedies
                          </span>
                          <span className="rounded-md bg-violet-50 px-2 py-1 text-[10px] font-semibold text-violet-700">
                            {item.motherTinctures?.length || 0} Tinctures
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <CalendarDays size={16} className="text-slate-400" />
                          {formatDate(
                            item.consultationDate || item.createdAt
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-bold ring-1 ring-inset ${getStatusStyle(
                            item.status
                          )}`}
                        >
                          {item.status || "N/A"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelected(item)}
                            title="View prescription"
                            className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye size={17} />
                          </button>
                          <button
                            onClick={() => handlePrint(item)}
                            title="Print prescription"
                            className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                          >
                            <Printer size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <span>
                Showing{" "}
                <strong className="text-slate-700">
                  {filteredConsultations.length}
                </strong>{" "}
                of{" "}
                <strong className="text-slate-700">
                  {consultations.length}
                </strong>{" "}
                prescriptions
              </span>
              <span>{completedCount} completed consultations</span>
            </div>
          </>
        )}
      </div>

      {/* Prescription Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <FileText size={22} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800">
                    Prescription Details
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {selected.consultationNumber || "Consultation"}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="overflow-y-auto bg-slate-50/50 p-4 sm:p-7">
              {/* Patient and Doctor */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
                    <User size={15} />
                    Patient Information
                  </div>
                  <p className="text-lg font-bold text-slate-800">
                    {getName(selected.patient)}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    Patient ID: {selected.patient?.patientId || "N/A"}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                    <Phone size={14} />
                    {selected.patient?.mobile || "N/A"}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
                    <Stethoscope size={15} />
                    Doctor Information
                  </div>
                  <p className="text-lg font-bold text-slate-800">
                    {getName(selected.doctor)}
                  </p>
                  <p className="mt-2 text-sm text-slate-500">
                    {selected.doctor?.specialization || "N/A"}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {selected.doctor?.qualification || ""}
                  </p>
                </div>
              </div>

              {/* Diagnosis */}
              <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-5">
                <div className="mb-3 flex items-center gap-2">
                  <Activity size={18} className="text-blue-600" />
                  <h3 className="font-bold text-slate-800">Diagnosis</h3>
                </div>
                <p className="rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  {getDiagnosis(selected.diagnosis)}
                </p>
              </div>

              {/* Remedies */}
              <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-bold text-slate-800">
                    <Pill size={19} className="text-blue-600" />
                    Remedies
                  </h3>
                  <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {selected.remedies?.length || 0} Items
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-100">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Remedy</th>
                        <th className="px-4 py-3">Potency</th>
                        <th className="px-4 py-3">Dose</th>
                        <th className="px-4 py-3">Frequency</th>
                        <th className="px-4 py-3">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selected.remedies?.length ? (
                        selected.remedies.map((medicine, index) => (
                          <tr key={medicine._id || index}>
                            <td className="px-4 py-3 font-semibold text-slate-800">
                              {medicine.name || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.potency || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.dose || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.frequency || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.duration || "—"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={5}
                            className="px-4 py-8 text-center text-slate-400"
                          >
                            No remedies prescribed
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mother Tinctures */}
              <div className="mt-5 rounded-2xl border border-slate-100 bg-white p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-bold text-slate-800">
                    <FlaskConical size={19} className="text-violet-600" />
                    Mother Tinctures (Q)
                  </h3>
                  <span className="rounded-lg bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
                    {selected.motherTinctures?.length || 0} Items
                  </span>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-100">
                  <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-4 py-3">Medicine</th>
                        <th className="px-4 py-3">Dose</th>
                        <th className="px-4 py-3">Frequency</th>
                        <th className="px-4 py-3">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selected.motherTinctures?.length ? (
                        selected.motherTinctures.map((medicine, index) => (
                          <tr key={medicine._id || index}>
                            <td className="px-4 py-3 font-semibold text-slate-800">
                              {medicine.name || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.dose || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.frequency || "—"}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                              {medicine.duration || "—"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan={4}
                            className="px-4 py-8 text-center text-slate-400"
                          >
                            No mother tinctures prescribed
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Advice and Follow-up */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <h3 className="font-bold text-slate-800">Advice</h3>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {selected.advice || "No advice provided"}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-5">
                  <h3 className="font-bold text-slate-800">Follow-up Date</h3>
                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                    <CalendarDays size={16} className="text-blue-600" />
                    {formatDate(selected.followUpDate)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-5 sm:col-span-2">
                  <h3 className="font-bold text-slate-800">Notes</h3>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {selected.notes || "No notes"}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 bg-white px-5 py-4 sm:flex-row sm:px-7">
              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Close
              </button>

              <button
                onClick={() => handlePrint(selected)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <Printer size={16} />
                Print Prescription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
