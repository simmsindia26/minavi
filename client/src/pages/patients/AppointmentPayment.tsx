import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  IndianRupee,
  Smartphone,
  ShieldCheck,
  CalendarDays,
  Clock3,
  Stethoscope,
  CreditCard,
  Info,
  HeartPulse,
  Building2,
} from "lucide-react";
import toast from "react-hot-toast";

interface PaymentState {
  appointmentId?: string;
  appointmentNumber?: string;
  paymentReference?: string;
  doctorName: string;
  specialization?: string;
  department?: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: string;
  appointmentFee: number;
}

const AppointmentPayment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const payment = location.state as PaymentState | null;

  // UPI settings - existing details preserved.
  const UPI_ID = "7750817880@ybl";
  const BUSINESS_NAME = "Minavi Clinic";

  if (!payment) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#f4f9f9] px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <Info size={30} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Payment details not found
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            We couldn't find the appointment details required to continue with
            payment. Please select your appointment again.
          </p>

          <button
            type="button"
            onClick={() => navigate("/patient/appointments")}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            <ArrowLeft size={18} />
            My Appointments
          </button>
        </div>
      </div>
    );
  }

  const paymentCode =
    payment.paymentReference ||
    payment.appointmentNumber ||
    "PAYMENT";

  const amount = Number(payment.appointmentFee || 0);

  const formattedAmount = amount.toLocaleString("en-IN");

  const transactionNote = `Appointment ${paymentCode}`;

  const upiUrl =
    `upi://pay` +
    `?pa=${encodeURIComponent(UPI_ID)}` +
    `&pn=${encodeURIComponent(BUSINESS_NAME)}` +
    `&am=${encodeURIComponent(amount)}` +
    `&cu=INR` +
    `&tn=${encodeURIComponent(transactionNote)}`;

  const copyText = async (value: string, message: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(message);
    } catch {
      toast.error("Unable to copy. Please copy manually.");
    }
  };

  const formatConsultationType = (type: string) => {
    switch (type) {
      case "NEW":
        return "New Consultation";
      case "FOLLOW_UP":
        return "Follow-up Consultation";
      case "ONLINE":
        return "Online Consultation";
      case "EMERGENCY":
        return "Emergency Consultation";
      default:
        return type?.replace(/_/g, " ") || "Consultation";
    }
  };

  const formatDate = (date: string) => {
    if (!date) return "Not available";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-4 py-6 sm:px-6 sm:py-9">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
            aria-label="Go back"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="min-w-0">
            <div className="mb-1 flex items-center gap-2 text-xs font-bold tracking-wider text-teal-700">
              <HeartPulse size={15} />
              MINAVI HEALTH CARE
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Appointment Payment
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Complete your appointment payment securely using UPI.
            </p>
          </div>
        </div>

        {/* Payment notice */}
        <div className="flex items-start gap-3 rounded-2xl border border-teal-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Secure UPI Payment
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              Use the payment button below to open your preferred UPI app.
              Verify the amount and recipient before completing the transaction.
            </p>
          </div>
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-5">

          {/* Appointment details */}
          <div className="space-y-5 lg:col-span-3">

            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <CalendarDays size={21} />
                  </div>

                  <div>
                    <h2 className="font-bold text-slate-900">
                      Appointment Details
                    </h2>
                    <p className="text-xs text-slate-500">
                      Review your booking information
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {/* Doctor */}
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                    <Stethoscope size={21} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">
                      CONSULTING DOCTOR
                    </p>
                    <p className="mt-1 break-words font-bold text-slate-900">
                      {payment.doctorName}
                    </p>

                    {payment.specialization && (
                      <p className="mt-1 text-sm text-slate-500">
                        {payment.specialization}
                      </p>
                    )}

                    {!payment.specialization && payment.department && (
                      <p className="mt-1 text-sm text-slate-500">
                        {payment.department}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <CalendarDays size={16} />
                      <span className="text-xs font-medium">Date</span>
                    </div>

                    <p className="mt-2 text-sm font-bold text-slate-900">
                      {formatDate(payment.appointmentDate)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock3 size={16} />
                      <span className="text-xs font-medium">Time</span>
                    </div>

                    <p className="mt-2 text-sm font-bold text-slate-900">
                      {payment.appointmentTime}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4 sm:col-span-2">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Building2 size={16} />
                      <span className="text-xs font-medium">
                        Consultation Type
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-bold text-slate-900">
                      {formatConsultationType(payment.consultationType)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment code */}
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <CreditCard size={21} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    Payment Reference
                  </h2>
                  <p className="text-xs text-slate-500">
                    Include this code in your payment message
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-teal-200 bg-teal-50 p-4 sm:p-5">
                <p className="text-xs font-bold tracking-wider text-teal-700">
                  UNIQUE PAYMENT CODE
                </p>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="break-all text-xl font-extrabold tracking-wider text-teal-900 sm:text-2xl">
                    {paymentCode}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(paymentCode, "Payment code copied")
                    }
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-teal-200 bg-white text-teal-700 transition hover:bg-teal-100"
                    aria-label="Copy payment code"
                  >
                    <Copy size={18} />
                  </button>
                </div>

                <p className="mt-3 text-xs leading-5 text-teal-800">
                  This reference is automatically added to the UPI transaction
                  note when you use the payment button.
                </p>
              </div>
            </div>
          </div>

          {/* Payment panel */}
          <div className="space-y-5 lg:col-span-2">

            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="bg-gradient-to-br from-teal-800 to-teal-600 px-6 py-7 text-center text-white">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                  <IndianRupee size={26} />
                </div>

                <p className="mt-4 text-sm font-medium text-teal-100">
                  TOTAL AMOUNT PAYABLE
                </p>

                <div className="mt-2 flex items-center justify-center">
                  <IndianRupee size={30} />
                  <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {formattedAmount}
                  </span>
                </div>

                <p className="mt-3 text-xs text-teal-100">
                  Appointment payment · INR
                </p>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                {/* UPI ID */}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold tracking-wider text-slate-500">
                      PAY TO UPI ID
                    </p>

                    <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                      UPI
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                    <p className="break-all text-sm font-bold text-slate-900">
                      {UPI_ID}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        copyText(UPI_ID, "UPI ID copied")
                      }
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-teal-700 shadow-sm transition hover:bg-teal-50"
                      aria-label="Copy UPI ID"
                    >
                      <Copy size={17} />
                    </button>
                  </div>

                  <p className="mt-2 text-xs text-slate-500">
                    Recipient: {BUSINESS_NAME}
                  </p>
                </div>

                {/* Pay button */}
                <a
                  href={upiUrl}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-4 text-center font-bold text-white shadow-sm transition hover:bg-green-700 active:scale-[0.99]"
                >
                  <Smartphone size={21} />
                  Pay ₹{formattedAmount} with UPI
                </a>

                <p className="text-center text-xs leading-5 text-slate-400">
                  Opens a compatible UPI app installed on your device.
                </p>

                <div className="border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <ShieldCheck size={18} className="text-teal-700" />
                    Payment Safety
                  </div>

                  <ul className="mt-3 space-y-2 text-xs leading-5 text-slate-500">
                    <li className="flex gap-2">
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-teal-600"
                      />
                      Verify the recipient and amount before paying.
                    </li>

                    <li className="flex gap-2">
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-teal-600"
                      />
                      Include your unique payment code.
                    </li>

                    <li className="flex gap-2">
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-teal-600"
                      />
                      Never share your UPI PIN or OTP with anyone.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Payment instructions */}
            <div className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Info size={19} className="text-teal-700" />
                Payment Instructions
              </h3>

              <ol className="mt-4 space-y-3">
                {[
                  "Tap the Pay with UPI button.",
                  "Choose your preferred UPI app.",
                  "Verify the amount and recipient details.",
                  `Check that the payment note contains ${paymentCode}.`,
                  "Complete the transaction in your UPI app.",
                ].map((instruction, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-800">
                      {index + 1}
                    </span>

                    <p className="pt-0.5 text-sm leading-5 text-slate-600">
                      {instruction}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* After payment */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />

            <div>
              <h3 className="font-bold text-amber-900">
                What happens after payment?
              </h3>

              <p className="mt-2 text-sm leading-6 text-amber-800">
                Your payment will be verified by the admin. It may take up to{" "}
                <strong>2 hours</strong> for the payment status to be updated.
                Please do not make another payment if you have already
                completed the transaction.
              </p>

              <p className="mt-2 text-xs leading-5 text-amber-700">
                No screenshot or UTR submission is required according to the
                current payment instructions.
              </p>
            </div>
          </div>
        </div>

        {/* Footer action */}
        <div className="flex flex-col items-center justify-center gap-3 pb-4 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/patient/appointments")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:w-auto"
          >
            <ArrowLeft size={17} />
            Back to Appointments
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppointmentPayment;