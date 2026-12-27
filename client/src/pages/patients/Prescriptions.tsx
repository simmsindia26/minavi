
import { useCallback, useEffect, useMemo, type ReactNode } from "react";
import { useState } from "react";

import {
  ClipboardList,
  Clock3,
  CalendarDays,
  FileText,
  RefreshCw,
  HeartPulse,
  CheckCircle2,
  Info,
  FlaskConical,
  Leaf,
  Pill,
  Stethoscope,
  UserRound,
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../../api/axios";

// Adjust these paths if your catalogue files are stored elsewhere.
import remediesCatalogue from "../../constants/remedies";
import motherTincturesCatalogue from "../../constants/motherTinctures";

/* =========================================================
   TYPES
========================================================= */

interface ConsultationMedicine {
  _id?: string;
  name?: string;
  number?: number;
  potency?: string;
  dose?: string;
  frequency?: string;
  duration?: string;
  reasonForSelection?: string;
  instructions?: string;
}

interface Doctor {
  _id?: string;
  doctorId?: string;
  firstName?: string;
  lastName?: string;
  specialization?: string;
  department?: string;
}

interface Consultation {
  _id: string;
  consultationNumber?: string;
  consultationCount?: number;
  createdAt?: string;
  consultationDate?: string;
  status?: string;
  remedies?: ConsultationMedicine[];
  motherTinctures?: ConsultationMedicine[];
  doctor?: Doctor;
}

interface DisplayMedicine extends ConsultationMedicine {
  type: "REMEDY" | "MOTHER_TINCTURE";
  consultationId: string;
  consultationNumber?: string;
  consultationDate?: string;
  doctor?: Doctor;
}

/* =========================================================
   CATALOGUE LOOKUP
========================================================= */

const getItemNumber = (
  item: ConsultationMedicine,
  type: "REMEDY" | "MOTHER_TINCTURE"
): number | string => {
  // If the consultation already stores the catalogue number,
  // use that number directly.
  if (item.number !== undefined && item.number !== null) {
    return item.number;
  }

  const catalogue =
    type === "REMEDY"
      ? remediesCatalogue
      : motherTincturesCatalogue;

  const medicineName = item.name?.trim().toLowerCase();

  if (!medicineName) {
    return "—";
  }

  const match = catalogue.find(
    (medicine) => medicine.name.trim().toLowerCase() === medicineName
  );

  return match?.number ?? "—";
};

/* =========================================================
   HELPERS
========================================================= */

const getDoctorName = (doctor?: Doctor) => {
  if (!doctor) return "Doctor";

  const name = `${doctor.firstName || ""} ${
    doctor.lastName || ""
  }`.trim();

  return name ? `Dr. ${name}` : "Doctor";
};

const getItemDosage = (item: ConsultationMedicine) =>
  item.potency || item.dose || "";

const formatDate = (date?: string) => {
  if (!date) return "Not specified";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Not specified";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const Prescriptions = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);

  /* =====================================================
     LOAD CONSULTATIONS
  ===================================================== */

  const loadConsultations = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/patient/consultations");

      const records = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      setConsultations(records);
    } catch (error: any) {
      console.error("Consultation loading error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load consultation records"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConsultations();
  }, [loadConsultations]);

  /* =====================================================
     GROUP REMEDIES
  ===================================================== */

  const remedies = useMemo<DisplayMedicine[]>(() => {
    return consultations.flatMap((consultation) =>
      (consultation.remedies || []).map((item) => ({
        ...item,
        type: "REMEDY" as const,
        consultationId: consultation._id,
        consultationNumber: consultation.consultationNumber,
        consultationDate:
          consultation.consultationDate || consultation.createdAt,
        doctor: consultation.doctor,
      }))
    );
  }, [consultations]);

  /* =====================================================
     GROUP MOTHER TINCTURES
  ===================================================== */

  const motherTinctures = useMemo<DisplayMedicine[]>(() => {
    return consultations.flatMap((consultation) =>
      (consultation.motherTinctures || []).map((item) => ({
        ...item,
        type: "MOTHER_TINCTURE" as const,
        consultationId: consultation._id,
        consultationNumber: consultation.consultationNumber,
        consultationDate:
          consultation.consultationDate || consultation.createdAt,
        doctor: consultation.doctor,
      }))
    );
  }, [consultations]);

  /* =====================================================
     STATISTICS
  ===================================================== */

  const totalItems = remedies.length + motherTinctures.length;

  const itemsWithInstructions = [
    ...remedies,
    ...motherTinctures,
  ].filter((item) => item.instructions?.trim()).length;

  const totalConsultations = consultations.length;

  /* =====================================================
     RENDER MEDICINE SECTION
  ===================================================== */

  const renderSection = (
    title: string,
    subtitle: string,
    items: DisplayMedicine[],
    sectionType: "remedy" | "tincture"
  ) => {
    const isRemedy = sectionType === "remedy";
    const SectionIcon = isRemedy ? Leaf : FlaskConical;

    return (
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        {/* SECTION HEADER */}

        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                isRemedy
                  ? "bg-teal-50 text-teal-700"
                  : "bg-cyan-50 text-cyan-700"
              }`}
            >
              <SectionIcon size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900">{title}</h2>

              <p className="mt-1 text-xs text-slate-500">
                {subtitle}
              </p>
            </div>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold ${
              isRemedy
                ? "bg-teal-50 text-teal-700"
                : "bg-cyan-50 text-cyan-700"
            }`}
          >
            {items.length} {items.length === 1 ? "Item" : "Items"}
          </span>
        </div>

        {/* EMPTY STATE */}

        {items.length === 0 ? (
          <div className="px-5 py-12 text-center sm:px-8">
            <div
              className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl ${
                isRemedy
                  ? "bg-teal-50 text-teal-700"
                  : "bg-cyan-50 text-cyan-700"
              }`}
            >
              <SectionIcon size={27} />
            </div>

            <h3 className="mt-4 font-bold text-slate-900">
              No {title} Found
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Your prescribed {title.toLowerCase()} will appear here
              once your doctor adds them to a consultation.
            </p>
          </div>
        ) : (
          /* MEDICINE CARDS */

          <div className="grid grid-cols-1 gap-4 bg-slate-50/50 p-4 sm:p-5 lg:grid-cols-2">
            {items.map((item, index) => {
              const medicineNumber = getItemNumber(item, item.type);
              const dosage = getItemDosage(item);

              return (
                <article
                  key={`${item._id || item.consultationId}-${index}`}
                  className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-teal-200 hover:shadow-md"
                >
                  {/* MEDICINE TITLE */}

                  <div className="flex items-start gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                        isRemedy
                          ? "bg-teal-50 text-teal-700"
                          : "bg-cyan-50 text-cyan-700"
                      }`}
                    >
                      <SectionIcon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-extrabold text-slate-900">
                        Medicine No. {medicineNumber}
                      </h3>

                      {dosage ? (
                        <p className="mt-1 text-sm font-semibold text-teal-700">
                          {dosage}
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-slate-400">
                          Dosage not specified
                        </p>
                      )}
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                        isRemedy
                          ? "bg-teal-50 text-teal-700"
                          : "bg-cyan-50 text-cyan-700"
                      }`}
                    >
                      {isRemedy ? "Remedy" : "Mother Tincture Q"}
                    </span>
                  </div>

                  {/* MEDICINE DETAILS */}

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {item.potency && (
                      <Detail
                        label="Potency"
                        value={item.potency}
                        icon={<Pill size={15} />}
                      />
                    )}

                    {item.dose && (
                      <Detail
                        label="Dose"
                        value={item.dose}
                        icon={<FlaskConical size={15} />}
                      />
                    )}

                    {item.frequency && (
                      <Detail
                        label="Frequency"
                        value={item.frequency}
                        icon={<Clock3 size={15} />}
                      />
                    )}

                    {item.duration && (
                      <Detail
                        label="Duration"
                        value={item.duration}
                        icon={<CalendarDays size={15} />}
                      />
                    )}
                  </div>

                  {/* REASON FOR SELECTION */}

                  {item.reasonForSelection && (
                    <div className="mt-4 rounded-xl border border-cyan-100 bg-cyan-50/50 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-cyan-800">
                        <Info size={15} />
                        Reason for Selection
                      </div>

                      <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                        {item.reasonForSelection}
                      </p>
                    </div>
                  )}

                  {/* INSTRUCTIONS */}

                  {item.instructions && (
                    <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/60 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
                        <Info size={15} />
                        Instructions
                      </div>

                      <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                        {item.instructions}
                      </p>
                    </div>
                  )}

                  {/* CONSULTATION SOURCE */}

                  <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <FileText
                        size={14}
                        className="text-teal-600"
                      />

                      <span>
                        {item.consultationNumber || "Consultation"}
                      </span>

                      <span className="text-slate-300">•</span>

                      <CalendarDays size={13} />

                      <span>
                        {formatDate(item.consultationDate)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <UserRound
                        size={14}
                        className="text-teal-600"
                      />

                      <span>{getDoctorName(item.doctor)}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-emerald-700">
                      <CheckCircle2 size={14} />
                      Recorded in consultation
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    );
  };

  /* =====================================================
     LOADING
  ===================================================== */

  if (loading) {
    return (
      <div className="min-h-[65vh] bg-[#f4f9f9] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
            <div className="mt-3 h-4 w-72 max-w-full animate-pulse rounded bg-slate-200" />
          </div>

          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-28 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-3 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* PAGE HEADER */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <HeartPulse size={17} />
              PATIENT PORTAL
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              My Prescriptions
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              View the remedy and mother tincture numbers, dosage and
              instructions recorded by your doctor.
            </p>
          </div>

          <button
            type="button"
            onClick={loadConsultations}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-teal-300 hover:text-teal-700"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label="Total Consultations"
            value={totalConsultations}
            description="Consultation records in your account"
            icon={<Stethoscope size={23} />}
            color="teal"
          />

          <StatCard
            label="Total Remedies & Tinctures"
            value={totalItems}
            description="Items recorded by your doctor"
            icon={<ClipboardList size={23} />}
            color="cyan"
          />

          <StatCard
            label="With Instructions"
            value={itemsWithInstructions}
            description="Items with additional directions"
            icon={<Info size={23} />}
            color="amber"
          />
        </div>

        {/* REMEDIES */}

        {renderSection(
          "Remedies",
          "Remedy numbers recorded in your consultations",
          remedies,
          "remedy"
        )}

        {/* MOTHER TINCTURES */}

        {renderSection(
          "Mother Tincture (Q)",
          "Mother tincture numbers recorded in your consultations",
          motherTinctures,
          "tincture"
        )}

        {/* CONSULTATION HISTORY */}

        {consultations.length > 0 && (
          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <CalendarDays size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Consultation History
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Consultations from which these medicines were recorded
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {consultations.map((consultation) => {
                const remedyCount =
                  consultation.remedies?.length || 0;

                const tinctureCount =
                  consultation.motherTinctures?.length || 0;

                return (
                  <div
                    key={consultation._id}
                    className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-teal-200 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">
                        {consultation.consultationNumber ||
                          `Consultation #${
                            consultation.consultationCount || ""
                          }`}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {getDoctorName(consultation.doctor)}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {formatDate(
                          consultation.consultationDate ||
                            consultation.createdAt
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-700">
                        {remedyCount} Remedies
                      </span>

                      <span className="rounded-full bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-700">
                        {tinctureCount} Tinctures
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* EMPTY CONSULTATION STATE */}

        {consultations.length === 0 && (
          <div className="rounded-2xl border border-slate-100 bg-white px-5 py-14 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
              <FileText size={30} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              No Consultation Records Found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Your consultation history, prescribed remedies and
              mother tinctures will appear here once your doctor
              records them.
            </p>
          </div>
        )}

        {/* FOOTER INFORMATION */}

        <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 p-5 sm:p-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
            <HeartPulse size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Follow Your Doctor's Instructions
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Use the medicine catalogue numbers along with the dosage,
              frequency, duration and instructions recorded by your
              doctor. If you have questions about your treatment,
              contact your healthcare provider.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   DETAIL COMPONENT
========================================================= */

const Detail = ({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: ReactNode;
}) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
      {icon}
      {label}
    </div>

    <p className="mt-2 break-words text-sm font-bold text-slate-800">
      {value}
    </p>
  </div>
);

/* =========================================================
   STAT CARD
========================================================= */

const StatCard = ({
  label,
  value,
  description,
  icon,
  color,
}: {
  label: string;
  value: number;
  description: string;
  icon: ReactNode;
  color: "teal" | "cyan" | "amber";
}) => {
  const styles = {
    teal: "bg-teal-50 text-teal-700",
    cyan: "bg-cyan-50 text-cyan-700",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {label}
          </p>

          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${styles[color]}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        {description}
      </p>
    </div>
  );
};

export default Prescriptions;
