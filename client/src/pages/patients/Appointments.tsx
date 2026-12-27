import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  CalendarDays,
  Clock3,
  CreditCard,
  Info,
  RefreshCw,
  XCircle,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
  ArrowRight,
  CalendarCheck,
  Wallet,
} from "lucide-react";

import api from "../../api/axios";

interface Appointment {
  _id: string;
  appointmentNumber?: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: string;
  status: string;
  nextFollowUpDate?: string | null;
  remedyAnalysis?: {
    nextFollowUpDate?: string | null;
  };
  consultation?: {
    nextFollowUpDate?: string | null;
    remedyAnalysis?: {
      nextFollowUpDate?: string | null;
    };
  };
  appointmentFee?: number;
  paymentAmount?: number;
  paymentReference?: string;
  paymentStatus?: "PENDING" | "PAID" | "PARTIAL" | "REFUNDED";
  doctor: {
    _id: string;
    doctorId: string;
    firstName: string;
    lastName: string;
    specialization?: string;
    department?: string;
    consultationFee?: number;
    followUpFee?: number;
  };
}

const Appointments = () => {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [filter, setFilter] = useState("ALL");

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/patient/appointments");
      setAppointments(res.data?.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Unable to load appointments");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const cancelAppointment = async (id: string) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) {
      return;
    }

    try {
      setCancellingId(id);

      await api.delete(`/patient/appointments/${id}`);

      toast.success("Appointment cancelled successfully");
      await loadAppointments();
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Unable to cancel appointment"
      );
    } finally {
      setCancellingId(null);
    }
  };

  const goToPayment = (item: Appointment) => {
    let fee = Number(item.appointmentFee || 0);

    if (!fee) {
      if (item.consultationType === "FOLLOW_UP") {
        fee = Number(item.doctor?.followUpFee || 0);
      } else {
        fee = Number(item.doctor?.consultationFee || 0);
      }
    }

    navigate("/appointment-payment", {
      state: {
        appointmentId: item._id,
        appointmentNumber: item.appointmentNumber || "",
        paymentReference: item.paymentReference || "",
        doctorId: item.doctor?._id || "",
        doctorName: `Dr. ${item.doctor?.firstName || ""} ${
          item.doctor?.lastName || ""
        }`.trim(),
        specialization: item.doctor?.specialization || "",
        department: item.doctor?.department || "",
        appointmentDate: item.appointmentDate,
        appointmentTime: item.appointmentTime,
        consultationType: item.consultationType,
        appointmentFee: fee,
        paymentStatus: item.paymentStatus || "PENDING",
      },
    });
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "BOOKED":
        return "bg-blue-50 text-blue-700 border-blue-100";
      case "CONFIRMED":
        return "bg-teal-50 text-teal-700 border-teal-100";
      case "CHECKED_IN":
        return "bg-purple-50 text-purple-700 border-purple-100";
      case "WAITING":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "IN_CONSULTATION":
        return "bg-indigo-50 text-indigo-700 border-indigo-100";
      case "COMPLETED":
        return "bg-green-50 text-green-700 border-green-100";
      case "CANCELLED":
        return "bg-red-50 text-red-700 border-red-100";
      case "NO_SHOW":
        return "bg-slate-100 text-slate-600 border-slate-200";
      case "POSTPONED":
      case "RESCHEDULED":
        return "bg-orange-50 text-orange-700 border-orange-100";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getPaymentClass = (status?: string) => {
    switch (status) {
      case "PAID":
        return "bg-green-50 text-green-700 border-green-100";
      case "PARTIAL":
        return "bg-orange-50 text-orange-700 border-orange-100";
      case "REFUNDED":
        return "bg-purple-50 text-purple-700 border-purple-100";
      case "PENDING":
      default:
        return "bg-amber-50 text-amber-700 border-amber-100";
    }
  };

  const formatConsultationType = (type: string) => {
    switch (type) {
      case "NEW":
        return "New Consultation";
      case "FOLLOW_UP":
        return "Follow-up";
      case "ONLINE":
        return "Online";
      case "EMERGENCY":
        return "Emergency";
      default:
        return type?.replace(/_/g, " ") || "Consultation";
    }
  };

  const formatDate = (date?: string | null) => {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Supports the date when the API returns it directly on the appointment
  // or nested under the linked consultation/remedy analysis.
  const getNextFollowUpDate = (item: Appointment) =>
    item.nextFollowUpDate ||
    item.remedyAnalysis?.nextFollowUpDate ||
    item.consultation?.nextFollowUpDate ||
    item.consultation?.remedyAnalysis?.nextFollowUpDate ||
    null;

  const formatStatus = (status: string) =>
    status?.replace(/_/g, " ") || "UNKNOWN";

  const getPaymentStatus = (item: Appointment) =>
    item.paymentStatus || "PENDING";

  const canPay = (item: Appointment) => {
    const paymentStatus = getPaymentStatus(item);

    return (
      paymentStatus === "PENDING" &&
      item.status !== "CANCELLED" &&
      item.status !== "COMPLETED"
    );
  };

  const canCancel = (item: Appointment) =>
    item.status === "BOOKED" || item.status === "CONFIRMED";

  const filteredAppointments =
    filter === "ALL"
      ? appointments
      : appointments.filter((item) => {
          if (filter === "UPCOMING") {
            return (
              ["BOOKED", "CONFIRMED", "CHECKED_IN", "WAITING"].includes(
                item.status
              )
            );
          }

          if (filter === "COMPLETED") {
            return item.status === "COMPLETED";
          }

          if (filter === "CANCELLED") {
            return item.status === "CANCELLED";
          }

          if (filter === "PENDING_PAYMENT") {
            return canPay(item);
          }

          return true;
        });

  const pendingPayments = appointments.filter(canPay).length;
  const completedAppointments = appointments.filter(
    (item) => item.status === "COMPLETED"
  ).length;
  const upcomingAppointments = appointments.filter((item) =>
    ["BOOKED", "CONFIRMED", "CHECKED_IN", "WAITING"].includes(item.status)
  ).length;

  const AppointmentStatus = ({ status }: { status: string }) => (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getStatusClass(
        status
      )}`}
    >
      {formatStatus(status)}
    </span>
  );

  const PaymentStatus = ({ status }: { status: string }) => (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getPaymentClass(
        status
      )}`}
    >
      {status}
    </span>
  );

  if (loading) {
    return (
      <div className="flex min-h-[450px] items-center justify-center bg-[#f4f9f9] px-4">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-teal-100 border-t-teal-700" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading your appointments...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <CalendarDays size={17} />
              PATIENT PORTAL
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              My Appointments
            </h1>

            <p className="mt-1 text-sm text-slate-500 sm:text-base">
              View and manage all your appointments in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={loadAppointments}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-teal-200 bg-white px-4 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition hover:bg-teal-50 sm:self-auto"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <CalendarDays size={20} />
              </div>
              <span className="hidden text-xs font-medium text-slate-400 sm:block">
                Total bookings
              </span>
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {appointments.length}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Total appointments
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Clock3 size={20} />
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {upcomingAppointments}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Upcoming
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <CheckCircle2 size={20} />
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {completedAppointments}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Completed
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Wallet size={20} />
            </div>
            <p className="mt-4 text-2xl font-bold text-slate-900">
              {pendingPayments}
            </p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Pending payments
            </p>
          </div>
        </div>

        {/* Payment information */}
        {pendingPayments > 0 && (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-amber-600">
              <Info size={21} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-amber-900">
                Payment verification information
              </h3>
              <p className="mt-1 text-sm leading-6 text-amber-800">
                If you have already completed your payment, please do not make
                another payment. Payment verification may take up to{" "}
                <strong>2 hours</strong> to be updated by the admin.
              </p>
            </div>
          </div>
        )}

        {/* Filter section */}
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">
                Appointment History
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredAppointments.length} appointment
                {filteredAppointments.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { label: "All", value: "ALL" },
                { label: "Upcoming", value: "UPCOMING" },
                { label: "Completed", value: "COMPLETED" },
                { label: "Cancelled", value: "CANCELLED" },
                { label: "Pending Payment", value: "PENDING_PAYMENT" },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  className={`rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                    filter === item.value
                      ? "bg-teal-700 text-white shadow-sm"
                      : "bg-slate-50 text-slate-600 hover:bg-teal-50 hover:text-teal-800"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Empty state */}
          {filteredAppointments.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-14 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <CalendarCheck size={30} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                {appointments.length === 0
                  ? "No appointments yet"
                  : "No appointments found"}
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                {appointments.length === 0
                  ? "Your booked appointments will appear here."
                  : "Try selecting another filter to view your appointments."}
              </p>

              {appointments.length === 0 && (
                <button
                  type="button"
                  onClick={() => navigate("/patient/book-appointment")}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  Book an Appointment
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Mobile cards */}
              <div className="space-y-4 lg:hidden">
                {filteredAppointments.map((item) => {
                  const paymentStatus = getPaymentStatus(item);

                  return (
                    <div
                      key={item._id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 bg-slate-50/70 p-4">
                        <div>
                          <p className="text-xs font-medium text-slate-400">
                            APPOINTMENT DATE
                          </p>
                          <div className="mt-1 flex items-center gap-2 font-bold text-slate-900">
                            <CalendarDays size={17} className="text-teal-700" />
                            {formatDate(item.appointmentDate)}
                          </div>
                          {item.appointmentNumber && (
                            <p className="mt-1 text-xs text-slate-500">
                              #{item.appointmentNumber}
                            </p>
                          )}
                        </div>

                        <AppointmentStatus status={item.status} />
                      </div>

                      <div className="space-y-4 p-4">
                        <div className="flex items-start gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                            <Stethoscope size={19} />
                          </div>

                          <div className="min-w-0">
                            <p className="font-bold text-slate-900">
                              Dr. {item.doctor?.firstName}{" "}
                              {item.doctor?.lastName}
                            </p>
                            <p className="mt-0.5 text-sm text-slate-500">
                              {item.doctor?.specialization ||
                                item.doctor?.department ||
                                "Doctor"}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl bg-slate-50 p-3">
                            <p className="text-xs text-slate-500">Time</p>
                            <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                              <Clock3 size={14} className="text-teal-700" />
                              {item.appointmentTime}
                            </p>
                          </div>

                          <div className="rounded-xl bg-slate-50 p-3">
                            <p className="text-xs text-slate-500">
                              Consultation
                            </p>
                            <p className="mt-1 text-sm font-semibold text-slate-800">
                              {formatConsultationType(item.consultationType)}
                            </p>
                          </div>
                        </div>

                        {getNextFollowUpDate(item) && (
                          <div className="flex items-center gap-3 rounded-xl border border-teal-100 bg-teal-50 p-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-teal-700">
                              <CalendarCheck size={19} />
                            </div>
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                                Next Follow-up Date
                              </p>
                              <p className="mt-1 text-sm font-bold text-teal-900">
                                {formatDate(getNextFollowUpDate(item))}
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                          <div>
                            <p className="text-xs text-slate-500">
                              Payment status
                            </p>
                            <div className="mt-1">
                              <PaymentStatus status={paymentStatus} />
                            </div>
                            {item.appointmentFee !== undefined && (
                              <p className="mt-2 text-sm font-bold text-slate-900">
                                ₹
                                {Number(item.appointmentFee).toLocaleString(
                                  "en-IN"
                                )}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {canPay(item) && (
                              <button
                                type="button"
                                onClick={() => goToPayment(item)}
                                className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-teal-800"
                              >
                                <CreditCard size={15} />
                                Pay Now
                              </button>
                            )}

                            {paymentStatus === "PAID" && (
                              <span className="inline-flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                                <CheckCircle2 size={14} />
                                Paid
                              </span>
                            )}

                            {canCancel(item) && (
                              <button
                                type="button"
                                disabled={cancellingId === item._id}
                                onClick={() => cancelAppointment(item._id)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                              >
                                <XCircle size={14} />
                                {cancellingId === item._id
                                  ? "Cancelling..."
                                  : "Cancel"}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop table */}
              <div className="hidden overflow-x-auto rounded-xl border border-slate-100 lg:block">
                <table className="w-full min-w-[1200px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th className="px-5 py-4">Appointment</th>
                      <th className="px-5 py-4">Doctor</th>
                      <th className="px-5 py-4">Consultation</th>
                      <th className="px-5 py-4">Next Follow-up</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Payment</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((item) => {
                      const paymentStatus = getPaymentStatus(item);

                      return (
                        <tr
                          key={item._id}
                          className="transition hover:bg-teal-50/30"
                        >
                          <td className="px-5 py-5">
                            <p className="font-semibold text-slate-900">
                              {formatDate(item.appointmentDate)}
                            </p>
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                              <Clock3 size={14} />
                              {item.appointmentTime}
                            </p>
                            {item.appointmentNumber && (
                              <p className="mt-1 text-xs text-slate-400">
                                #{item.appointmentNumber}
                              </p>
                            )}
                          </td>

                          <td className="px-5 py-5">
                            <p className="font-semibold text-slate-900">
                              Dr. {item.doctor?.firstName}{" "}
                              {item.doctor?.lastName}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                              {item.doctor?.specialization ||
                                item.doctor?.department ||
                                "Doctor"}
                            </p>
                          </td>

                          <td className="px-5 py-5">
                            <span className="text-sm font-medium text-slate-700">
                              {formatConsultationType(item.consultationType)}
                            </span>
                          </td>

                          <td className="px-5 py-5">
                            {getNextFollowUpDate(item) ? (
                              <div className="inline-flex items-center gap-2 rounded-lg border border-teal-100 bg-teal-50 px-3 py-2 text-sm font-semibold text-teal-800">
                                <CalendarCheck size={15} />
                                {formatDate(getNextFollowUpDate(item))}
                              </div>
                            ) : (
                              <span className="text-sm text-slate-400">Not scheduled</span>
                            )}
                          </td>

                          <td className="px-5 py-5">
                            <AppointmentStatus status={item.status} />
                          </td>

                          <td className="px-5 py-5">
                            <PaymentStatus status={paymentStatus} />
                            {item.appointmentFee !== undefined && (
                              <p className="mt-2 text-sm font-bold text-slate-800">
                                ₹
                                {Number(item.appointmentFee).toLocaleString(
                                  "en-IN"
                                )}
                              </p>
                            )}
                          </td>

                          <td className="px-5 py-5">
                            <div className="flex justify-end gap-2">
                              {canPay(item) && (
                                <button
                                  type="button"
                                  onClick={() => goToPayment(item)}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
                                >
                                  <CreditCard size={14} />
                                  Pay Now
                                </button>
                              )}

                              {paymentStatus === "PAID" && (
                                <span className="inline-flex items-center gap-1 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
                                  <CheckCircle2 size={14} />
                                  Paid
                                </span>
                              )}

                              {canCancel(item) && (
                                <button
                                  type="button"
                                  disabled={cancellingId === item._id}
                                  onClick={() => cancelAppointment(item._id)}
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                                >
                                  <XCircle size={14} />
                                  {cancellingId === item._id
                                    ? "Cancelling..."
                                    : "Cancel"}
                                </button>
                              )}

                              {item.status === "CANCELLED" && (
                                <span className="text-xs font-medium text-slate-400">
                                  Cancelled
                                </span>
                              )}

                              {item.status === "COMPLETED" && (
                                <span className="text-xs font-medium text-green-700">
                                  Completed
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        {/* Footer information */}
        <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-white p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
          <p className="text-xs leading-5 text-slate-500 sm:text-sm">
            For appointment-related assistance or payment verification,
            please contact Minavi Health Care. Please keep your appointment
            details available when contacting support.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Appointments;