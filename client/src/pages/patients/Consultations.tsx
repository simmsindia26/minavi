import { useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  ClipboardList,
  Stethoscope,
  ArrowRight,
  CalendarPlus,
  RefreshCw,
  HeartPulse,
  History,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";

interface Doctor {
  _id?: string;
  firstName?: string;
  lastName?: string;
}

interface Consultation {
  _id: string;
  createdAt?: string;
  followUpDate?: string;
  nextFollowUpDate?: string;
  remedyAnalysis?: {
    nextFollowUpDate?: string;
    followUpDate?: string;
  };
  status?: string;
  doctor?: Doctor;
}

interface Appointment {
  _id: string;
  appointmentDate?: string;
  consultationType?: string;
  status?: string;
}

const Consultations = () => {
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  /* ==========================================
     LOAD DATA
  ========================================== */

  const loadData = async () => {
    setLoading(true);

    try {
      const [consultationRes, appointmentRes] = await Promise.all([
        api.get("/patient/consultations"),
        api.get("/patient/appointments"),
      ]);

      setConsultations(consultationRes.data?.data || []);
      setAppointments(appointmentRes.data?.data || []);
    } catch (error: any) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load consultations"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================
     FORMAT DATE
  ========================================== */

  const formatDate = (date?: string) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "-";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  /* ==========================================
     DOCTOR NAME
  ========================================== */

  const doctorName = (doctor?: Doctor) => {
    if (!doctor) return "Doctor";

    const name = `${doctor.firstName || ""} ${
      doctor.lastName || ""
    }`.trim();

    return name ? `Dr. ${name}` : "Doctor";
  };

  /* ==========================================
     GET FOLLOW-UP DATE
     Supports both the direct field and the
     remedyAnalysis field returned by consultation APIs.
  ========================================== */

  const getFollowUpDate = (consultation: Consultation) =>
    consultation.followUpDate ||
    consultation.nextFollowUpDate ||
    consultation.remedyAnalysis?.nextFollowUpDate ||
    consultation.remedyAnalysis?.followUpDate ||
    "";

  /* ==========================================
     CHECK FOLLOW-UP BOOKED
  ========================================== */

  const isFollowUpBooked = (consultation: Consultation) => {
    const scheduledDate = getFollowUpDate(consultation);

    if (!scheduledDate) {
      return false;
    }

    const followUpDate = new Date(scheduledDate);

    if (Number.isNaN(followUpDate.getTime())) {
      return false;
    }

    return appointments.some((appointment) => {
      if (appointment.consultationType !== "FOLLOW_UP") {
        return false;
      }

      if (!appointment.appointmentDate) {
        return false;
      }

      const appointmentDate = new Date(
        appointment.appointmentDate
      );

      if (Number.isNaN(appointmentDate.getTime())) {
        return false;
      }

      return (
        appointmentDate.toDateString() ===
        followUpDate.toDateString()
      );
    });
  };

  /* ==========================================
     STATISTICS
  ========================================== */

  const totalConsultations = consultations.length;

  const followUpAvailable = consultations.filter(
    (consultation) =>
      getFollowUpDate(consultation) &&
      !isFollowUpBooked(consultation)
  ).length;

  const followUpBooked = consultations.filter(
    (consultation) =>
      getFollowUpDate(consultation) &&
      isFollowUpBooked(consultation)
  ).length;

  /* ==========================================
     LOADING
  ========================================== */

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

          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-2xl bg-white shadow-sm"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================
     MAIN UI
  ========================================== */

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-3 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* ======================================
            PAGE HEADER
        ====================================== */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <HeartPulse size={17} />
              PATIENT PORTAL
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              My Consultations
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              View your consultation history and manage follow-up visits.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-teal-300 hover:text-teal-700"
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-teal-700/20 transition hover:bg-teal-800"
            >
              <CalendarPlus size={17} />
              Book Appointment
            </Link>
          </div>
        </div>

        {/* ======================================
            SUMMARY CARDS
        ====================================== */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          {/* Total consultations */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Total Consultations
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                  {totalConsultations}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <ClipboardList size={23} />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Your consultation history
            </p>
          </div>

          {/* Follow-up pending */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Follow-ups Available
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                  {followUpAvailable}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Clock3 size={23} />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Follow-ups awaiting booking
            </p>
          </div>

          {/* Follow-up booked */}
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  Follow-ups Booked
                </p>

                <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                  {followUpBooked}
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={23} />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Follow-up appointments scheduled
            </p>
          </div>
        </div>

        {/* ======================================
            CONSULTATION HISTORY
        ====================================== */}

        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          {/* Section heading */}
          <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <History size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Consultation History
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Your previous consultations and follow-up schedules
                </p>
              </div>
            </div>

            <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
              {totalConsultations} Records
            </span>
          </div>

          {/* Empty state */}
          {consultations.length === 0 ? (
            <div className="px-5 py-16 text-center sm:px-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Stethoscope size={30} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                No Consultations Found
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Your consultation history will appear here once you
                have completed a consultation with our doctors.
              </p>

              <Link
                to="/book-appointment"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Book Your First Appointment
                <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">

              {consultations.map((consultation, index) => {
                const booked = isFollowUpBooked(consultation);
                const followUpDate = getFollowUpDate(consultation);

                return (
                  <article
                    key={consultation._id}
                    className="p-5 transition hover:bg-slate-50/60 sm:p-6"
                  >
                    <div className="flex flex-col gap-5">

                      {/* Main consultation details */}
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                        <div className="flex min-w-0 items-start gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                            <CalendarDays size={23} />
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-bold text-slate-900">
                                Consultation #{consultations.length - index}
                              </h3>

                              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                                Consultation
                              </span>
                            </div>

                            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                              <UserRound size={15} className="shrink-0" />
                              <span className="truncate">
                                {doctorName(consultation.doctor)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Follow-up status */}
                        <div>
                          {followUpDate ? (
                            booked ? (
                              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                                <CheckCircle2 size={15} />
                                Follow-up Booked
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700">
                                <Clock3 size={15} />
                                Follow-up Pending
                              </span>
                            )
                          ) : (
                            <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-500">
                              <CheckCircle2 size={15} />
                              No Follow-up
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Date information */}
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Consultation date */}
                        <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                            <CalendarDays size={15} />
                            Consultation Date
                          </div>

                          <p className="mt-2 text-sm font-bold text-slate-800">
                            {formatDate(consultation.createdAt)}
                          </p>
                        </div>

                        {/* Follow-up date */}
                        <div
                          className={`rounded-xl border p-4 ${
                            followUpDate
                              ? "border-teal-100 bg-teal-50/50"
                              : "border-slate-100 bg-slate-50/70"
                          }`}
                        >
                          <div
                            className={`flex items-center gap-2 text-xs font-semibold ${
                              followUpDate
                                ? "text-teal-700"
                                : "text-slate-500"
                            }`}
                          >
                            <Clock3 size={15} />
                            Follow-up Date
                          </div>

                          <p
                            className={`mt-2 text-sm font-bold ${
                              followUpDate
                                ? "text-teal-800"
                                : "text-slate-400"
                            }`}
                          >
                            {followUpDate
                              ? formatDate(followUpDate)
                              : "Not scheduled"}
                          </p>
                        </div>
                      </div>

                      {/* Action section */}
                      {followUpDate && (
                        <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">

                          <p className="text-xs leading-5 text-slate-500">
                            {booked
                              ? "Your follow-up appointment has been scheduled."
                              : "A follow-up has been recommended. Book your appointment to continue your care."}
                          </p>

                          {booked ? (
                            <Link
                              to="/patient/appointments"
                              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
                            >
                              <CheckCircle2 size={16} />
                              View Appointments
                            </Link>
                          ) : consultation.doctor?._id ? (
                            <Link
                              to={`/book-appointment?doctor=${encodeURIComponent(
                                consultation.doctor._id
                              )}&date=${encodeURIComponent(
                                followUpDate.substring(0, 10)
                              )}&followUp=true`}
                              className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
                            >
                              <CalendarPlus size={16} />
                              Book Follow-up
                              <ArrowRight size={15} />
                            </Link>
                          ) : (
                            <span className="text-xs font-medium text-slate-400">
                              Doctor information unavailable
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* ======================================
            HELP SECTION
        ====================================== */}

        <div className="flex flex-col gap-4 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 to-cyan-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
              <HeartPulse size={22} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Need another consultation?
              </h3>

              <p className="mt-1 text-sm leading-5 text-slate-500">
                Schedule your next appointment with our healthcare team.
              </p>
            </div>
          </div>

          <Link
            to="/book-appointment"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Book Appointment
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Consultations;