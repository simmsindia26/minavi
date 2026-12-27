
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  IndianRupee,
  RefreshCw,
  Wallet,
  TrendingUp,
  CalendarDays,
  User,
  Stethoscope,
  AlertCircle,
  ShieldCheck,
  RotateCcw,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Appointment {
  _id: string;
  appointmentNumber?: string;
  paymentReference?: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: string;
  status: string;
  appointmentFee?: number;
  paymentAmount?: number;
  paymentStatus?: "PENDING" | "PAID" | "PARTIAL" | "REFUNDED";

  patient?: {
    _id: string;
    patientId?: string;
    firstName: string;
    lastName?: string;
    mobile?: string;
  };

  doctor?: {
    _id: string;
    doctorId?: string;
    firstName: string;
    lastName?: string;
    specialization?: string;
    department?: string;
  };
}

type PaymentFilter =
  | "ALL"
  | "PENDING"
  | "PAID"
  | "PARTIAL"
  | "REFUNDED";

const formatCurrency = (amount: number) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return "N/A";

  return value.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getPatientName = (item: Appointment) =>
  `${item.patient?.firstName || ""} ${
    item.patient?.lastName || ""
  }`.trim() || "Unknown Patient";

const getDoctorName = (item: Appointment) =>
  `${item.doctor?.firstName || ""} ${
    item.doctor?.lastName || ""
  }`.trim() || "Not Assigned";

const formatType = (type: string) => {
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
      return type || "N/A";
  }
};

const getStatusStyle = (status: string) => {
  switch (status) {
    case "PAID":
      return "bg-emerald-50 text-emerald-700 ring-emerald-100";
    case "REFUNDED":
      return "bg-violet-50 text-violet-700 ring-violet-100";
    case "PARTIAL":
      return "bg-orange-50 text-orange-700 ring-orange-100";
    default:
      return "bg-amber-50 text-amber-700 ring-amber-100";
  }
};

const StatusBadge = ({ status }: { status: string }) => {
  const config = {
    PAID: {
      label: "Paid",
      icon: CheckCircle2,
    },
    REFUNDED: {
      label: "Refunded",
      icon: XCircle,
    },
    PARTIAL: {
      label: "Partial",
      icon: Wallet,
    },
    PENDING: {
      label: "Pending",
      icon: Clock,
    },
  }[status] || {
    label: status || "Pending",
    icon: Clock,
  };

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ring-1 ring-inset ${getStatusStyle(
        status
      )}`}
    >
      <Icon size={13} />
      {config.label}
    </span>
  );
};

const SummaryCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  bg,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}) => (
  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-800">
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

const Payments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<PaymentFilter>("ALL");
  const [processingId, setProcessingId] = useState<string | null>(null);

  const loadPayments = async () => {
    try {
      setLoading(true);

      const res = await api.get("/appointments");

      setAppointments(res.data?.data || []);
    } catch (error) {
      console.error("Payments error:", error);
      toast.error("Unable to load payments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const paymentStatus = (item: Appointment) =>
    item.paymentStatus || "PENDING";

  const filteredPayments = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return appointments.filter((item) => {
      const status = paymentStatus(item);

      const matchesStatus =
        filter === "ALL" || status === filter;

      const searchable = [
        getPatientName(item),
        getDoctorName(item),
        item.appointmentNumber,
        item.paymentReference,
        item.patient?.mobile,
        item.patient?.patientId,
      ];

      const matchesSearch =
        !keyword ||
        searchable.some((value) =>
          String(value || "").toLowerCase().includes(keyword)
        );

      return matchesStatus && matchesSearch;
    });
  }, [appointments, search, filter]);

  const total = appointments.length;

  const pending = appointments.filter(
    (item) => paymentStatus(item) === "PENDING"
  ).length;

  const paid = appointments.filter(
    (item) => paymentStatus(item) === "PAID"
  ).length;

  const partial = appointments.filter(
    (item) => paymentStatus(item) === "PARTIAL"
  ).length;

  const refunded = appointments.filter(
    (item) => paymentStatus(item) === "REFUNDED"
  ).length;

  const totalAmount = appointments.reduce(
    (sum, item) => sum + Number(item.appointmentFee || 0),
    0
  );

  const receivedAmount = appointments.reduce((sum, item) => {
    const status = paymentStatus(item);

    if (status === "PAID" || status === "PARTIAL") {
      return (
        sum +
        Number(
          item.paymentAmount ||
            (status === "PAID" ? item.appointmentFee : 0) ||
            0
        )
      );
    }

    return sum;
  }, 0);

  const verifyPayment = async (item: Appointment) => {
    if (paymentStatus(item) === "PAID") return;

    const confirmed = window.confirm(
      `Verify payment for ${getPatientName(item)}?\n\n` +
        `Payment Code: ${
          item.paymentReference || item.appointmentNumber || "N/A"
        }\n\n` +
        `Amount: ${formatCurrency(item.appointmentFee || 0)}`
    );

    if (!confirmed) return;

    try {
      setProcessingId(item._id);

      await api.patch(`/appointments/${item._id}/payment`, {
        paymentStatus: "PAID",
        paymentAmount: Number(item.appointmentFee || 0),
      });

      toast.success("Payment verified successfully");
      await loadPayments();
    } catch (error: any) {
      console.error(error);

      toast.error(
        error.response?.data?.message ||
          "Unable to verify payment"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const refundPayment = async (item: Appointment) => {
    const confirmed = window.confirm(
      `Mark payment for ${getPatientName(item)} as refunded?`
    );

    if (!confirmed) return;

    try {
      setProcessingId(item._id);

      await api.patch(`/appointments/${item._id}/payment`, {
        paymentStatus: "REFUNDED",
      });

      toast.success("Payment marked as refunded");
      await loadPayments();
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to update payment"
      );
    } finally {
      setProcessingId(null);
    }
  };

  const filterOptions: {
    label: string;
    value: PaymentFilter;
    count: number;
  }[] = [
    { label: "All Payments", value: "ALL", count: total },
    { label: "Pending", value: "PENDING", count: pending },
    { label: "Paid", value: "PAID", count: paid },
    { label: "Partial", value: "PARTIAL", count: partial },
    { label: "Refunded", value: "REFUNDED", count: refunded },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading payment records...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <Wallet size={14} />
            Finance Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Payments
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage appointment payments and verify UPI transactions.
          </p>
        </div>

        <button
          onClick={loadPayments}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Payments
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title="Total Appointments"
          value={total}
          subtitle="All appointment payment records"
          icon={CreditCard}
          color="text-blue-600"
          bg="bg-blue-50"
        />

        <SummaryCard
          title="Pending Payments"
          value={pending}
          subtitle="Awaiting verification"
          icon={Clock}
          color="text-amber-600"
          bg="bg-amber-50"
        />

        <SummaryCard
          title="Paid Payments"
          value={paid}
          subtitle="Successfully verified"
          icon={CheckCircle2}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />

        <SummaryCard
          title="Partial Payments"
          value={partial}
          subtitle="Partially received"
          icon={Wallet}
          color="text-orange-600"
          bg="bg-orange-50"
        />

        <SummaryCard
          title="Total Appointment Value"
          value={formatCurrency(totalAmount)}
          subtitle="Total scheduled appointment fees"
          icon={TrendingUp}
          color="text-indigo-600"
          bg="bg-indigo-50"
        />

        <SummaryCard
          title="Amount Received"
          value={formatCurrency(receivedAmount)}
          subtitle="Paid and partial payments"
          icon={IndianRupee}
          color="text-blue-600"
          bg="bg-blue-50"
        />
      </div>

      {/* Payment Collection Overview */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Payment Collection Overview
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Received amount against total appointment value
            </p>
          </div>

          <span className="text-sm font-bold text-blue-600">
            {totalAmount > 0
              ? `${Math.min(
                  (receivedAmount / totalAmount) * 100,
                  100
                ).toFixed(1)}% collected`
              : "0% collected"}
          </span>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{
              width: `${
                totalAmount > 0
                  ? Math.min(
                      (receivedAmount / totalAmount) * 100,
                      100
                    )
                  : 0
              }%`,
            }}
          />
        </div>

        <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs">
          <span className="text-slate-500">
            Received:{" "}
            <strong className="text-emerald-600">
              {formatCurrency(receivedAmount)}
            </strong>
          </span>
          <span className="text-slate-500">
            Total:{" "}
            <strong className="text-slate-700">
              {formatCurrency(totalAmount)}
            </strong>
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search patient, doctor, appointment or payment code..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50"
              >
                Clear Search
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                  filter === option.value
                    ? "bg-blue-600 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {option.label}
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    filter === option.value
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {option.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-slate-800">
              Payment Transactions
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Appointment payment and verification records
            </p>
          </div>

          <span className="w-fit rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
            {filteredPayments.length} Records
          </span>
        </div>

        {filteredPayments.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
            <div className="rounded-2xl bg-slate-100 p-5 text-slate-400">
              <AlertCircle size={30} />
            </div>

            <h3 className="mt-4 font-semibold text-slate-700">
              No payment records found
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Try changing your search or payment status filter.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setFilter("ALL");
              }}
              className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1150px] text-left">
              <thead className="border-b border-slate-100 bg-slate-50/80">
                <tr className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4">Appointment</th>
                  <th className="px-5 py-4">Patient</th>
                  <th className="px-5 py-4">Doctor</th>
                  <th className="px-5 py-4">Date & Time</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4 text-right">Amount</th>
                  <th className="px-5 py-4 text-center">Payment Code</th>
                  <th className="px-5 py-4 text-center">Status</th>
                  <th className="px-5 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredPayments.map((item) => {
                  const status = paymentStatus(item);
                  const isProcessing = processingId === item._id;

                  return (
                    <tr
                      key={item._id}
                      className="transition hover:bg-blue-50/30"
                    >
                      {/* Appointment */}
                      <td className="px-5 py-4">
                        <p className="text-sm font-bold text-slate-800">
                          {item.appointmentNumber || "—"}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item._id.slice(-8)}
                        </p>
                      </td>

                      {/* Patient */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <User size={17} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700">
                              {getPatientName(item)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.patient?.patientId || "No Patient ID"}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400">
                              {item.patient?.mobile || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Doctor */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <Stethoscope size={16} />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700">
                              Dr. {getDoctorName(item)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.doctor?.specialization || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <CalendarDays
                            size={16}
                            className="text-slate-400"
                          />
                          <div>
                            <p className="text-sm font-medium text-slate-700">
                              {formatDate(item.appointmentDate)}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.appointmentTime || "—"}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Type */}
                      <td className="px-5 py-4">
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-600">
                          {formatType(item.consultationType)}
                        </span>
                      </td>

                      {/* Amount */}
                      <td className="px-5 py-4 text-right">
                        <p className="inline-flex items-center text-sm font-bold text-slate-800">
                          <IndianRupee size={14} />
                          {Number(
                            item.appointmentFee || 0
                          ).toLocaleString("en-IN")}
                        </p>

                        {status === "PARTIAL" && (
                          <p className="mt-1 text-xs font-medium text-orange-600">
                            Received:{" "}
                            {formatCurrency(item.paymentAmount || 0)}
                          </p>
                        )}
                      </td>

                      {/* Payment Code */}
                      <td className="px-5 py-4 text-center">
                        <span className="inline-block rounded-lg border border-blue-100 bg-blue-50 px-3 py-1.5 font-mono text-xs font-bold text-blue-700">
                          {item.paymentReference || "—"}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-5 py-4 text-center">
                        <StatusBadge status={status} />
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4 text-center">
                        {status === "PENDING" && (
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => verifyPayment(item)}
                            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isProcessing ? (
                              <RefreshCw
                                size={14}
                                className="animate-spin"
                              />
                            ) : (
                              <ShieldCheck size={14} />
                            )}
                            Verify
                          </button>
                        )}

                        {status === "PAID" && (
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => refundPayment(item)}
                            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-red-200 bg-white px-3.5 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                          >
                            {isProcessing ? (
                              <RefreshCw
                                size={14}
                                className="animate-spin"
                              />
                            ) : (
                              <RotateCcw size={14} />
                            )}
                            Refund
                          </button>
                        )}

                        {status === "PARTIAL" && (
                          <span className="text-xs font-medium text-orange-600">
                            Partial
                          </span>
                        )}

                        {status === "REFUNDED" && (
                          <span className="text-xs font-medium text-slate-400">
                            Completed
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

        {filteredPayments.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-3 text-xs text-slate-500">
            Showing{" "}
            <strong className="text-slate-700">
              {filteredPayments.length}
            </strong>{" "}
            of{" "}
            <strong className="text-slate-700">{total}</strong> payment
            records
          </div>
        )}
      </div>

      {/* Admin Note */}
      {pending > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
            <AlertCircle size={19} />
          </div>

          <div>
            <p className="text-sm font-bold text-amber-800">
              {pending} payment(s) pending verification
            </p>
            <p className="mt-1 text-xs leading-5 text-amber-700">
              Match the patient's unique payment code with the UPI
              transaction before clicking Verify Payment.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payments;
