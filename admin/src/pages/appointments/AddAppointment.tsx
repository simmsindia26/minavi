
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  IndianRupee,
  UserRound,
  Stethoscope,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ClipboardList,
  ShieldCheck,
  RefreshCw,
  Phone,
  Building2,
  AlertCircle,
  Wallet,
  Hash,
} from "lucide-react";
import api from "../../api/axios";

interface Patient {
  _id: string;
  patientId: string;
  firstName: string;
  lastName: string;
}

interface Doctor {
  _id: string;
  doctorId: string;
  firstName: string;
  lastName: string;
  department: string;
  specialization?: string;
  consultationFee: number;
  followUpFee?: number;
}

interface Slot {
  time: string;
  available: boolean;
}

interface AppointmentForm {
  patient: string;
  doctor: string;
  appointmentDate: string;
  appointmentTime: string;
  consultationType: "NEW" | "FOLLOW_UP" | "ONLINE" | "EMERGENCY";
  priority: "NORMAL" | "URGENT" | "EMERGENCY";
  reason: string;
}

interface AppointmentResponse {
  _id: string;
  appointmentNumber?: string;
  tokenNumber?: number;
  appointmentFee?: number;
  paymentAmount?: number;
  paymentReference?: string;
  paymentStatus?: string;
  appointmentDate?: string;
  appointmentTime?: string;
}

const formatCurrency = (amount: number) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const formatDate = (date?: string) => {
  if (!date) return "—";

  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "—";

  return value.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const FieldLabel = ({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) => (
  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
    <Icon size={16} className="text-blue-600" />
    {children}
  </label>
);

const inputClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:bg-slate-100";

const InfoBox = ({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
}) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
      <Icon size={14} />
      {label}
    </div>
    <p className="mt-2 break-words text-sm font-bold text-slate-800">
      {value}
    </p>
  </div>
);

const AddAppointment = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm<AppointmentForm>({
    defaultValues: {
      consultationType: "NEW",
      priority: "NORMAL",
      reason: "",
      patient: "",
      doctor: "",
      appointmentDate: "",
      appointmentTime: "",
    },
  });

  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loadingPatients, setLoadingPatients] = useState(true);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [bookedAppointment, setBookedAppointment] =
    useState<AppointmentResponse | null>(null);

  const doctorId = watch("doctor");
  const date = watch("appointmentDate");
  const consultationType = watch("consultationType");

  const selectedDoctor = doctors.find(
    (doctor) => doctor._id === doctorId
  );

  const appointmentFee =
    consultationType === "FOLLOW_UP"
      ? Number(selectedDoctor?.followUpFee || 0)
      : Number(selectedDoctor?.consultationFee || 0);

  useEffect(() => {
    loadPatients();
    loadDoctors();
  }, []);

  useEffect(() => {
    setSelectedSlot("");
    setValue("appointmentTime", "");

    if (doctorId && date) {
      loadSlots();
    } else {
      setSlots([]);
    }
  }, [doctorId, date, setValue]);

  const loadPatients = async () => {
    try {
      setLoadingPatients(true);
      const res = await api.get("/patients");
      setPatients(res.data.data || []);
    } catch (error) {
      console.error("Patients error:", error);
      toast.error("Unable to load patients");
    } finally {
      setLoadingPatients(false);
    }
  };

  const loadDoctors = async () => {
    try {
      setLoadingDoctors(true);
      const res = await api.get("/doctors/dropdown");
      setDoctors(res.data.data || []);
    } catch (error) {
      console.error("Doctors error:", error);
      toast.error("Unable to load doctors");
    } finally {
      setLoadingDoctors(false);
    }
  };

  const loadSlots = async () => {
    try {
      setLoadingSlots(true);

      const res = await api.get(
        `/slots/${doctorId}?date=${date}`
      );

      setSlots(res.data.data || []);
    } catch (error) {
      console.error("Slots error:", error);
      setSlots([]);
      toast.error("Unable to load slots");
    } finally {
      setLoadingSlots(false);
    }
  };

  const selectSlot = (time: string) => {
    setSelectedSlot(time);
    setValue("appointmentTime", time, {
      shouldValidate: true,
    });
  };

  const onSubmit = async (data: AppointmentForm) => {
    try {
      if (!data.patient) {
        toast.error("Please select a patient");
        return;
      }

      if (!data.doctor) {
        toast.error("Please select a doctor");
        return;
      }

      if (!data.appointmentDate) {
        toast.error("Please select appointment date");
        return;
      }

      if (!data.appointmentTime) {
        toast.error("Please select an appointment slot");
        return;
      }

      if (!selectedDoctor) {
        toast.error("Doctor information not found");
        return;
      }

      const department = selectedDoctor.department;

      if (!department) {
        toast.error("Doctor department is not configured");
        return;
      }

      const payload = {
        patient: data.patient,
        doctor: data.doctor,
        department,
        appointmentDate: data.appointmentDate,
        appointmentTime: data.appointmentTime,
        consultationType: data.consultationType,
        priority: data.priority,
        reason: data.reason || "",
        appointmentFee,
        paymentAmount: 0,
        paymentStatus: "PENDING",
        paymentMethod: "UPI_MANUAL",
        source: "RECEPTION",
      };

      const res = await api.post("/appointments", payload);

      setBookedAppointment(res.data.data);
      toast.success("Appointment booked successfully");
    } catch (err: any) {
      console.error("Booking error:", err);

      toast.error(
        err.response?.data?.message || "Booking failed"
      );
    }
  };

  /* SUCCESS SCREEN */
  if (bookedAppointment) {
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-10 text-center text-white">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
              <CheckCircle2 size={34} />
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              Appointment Booked!
            </h2>

            <p className="mt-2 text-sm text-blue-100">
              Your appointment has been successfully created.
            </p>

            <span className="mt-4 inline-flex rounded-full bg-amber-400/20 px-4 py-2 text-xs font-bold text-amber-100 ring-1 ring-amber-200/30">
              <Clock size={14} className="mr-2" />
              Payment Pending
            </span>
          </div>

          <div className="p-5 sm:p-7">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
              Appointment Information
            </h3>

            <div className="grid gap-3 sm:grid-cols-2">
              <InfoBox
                label="Appointment Number"
                value={bookedAppointment.appointmentNumber || "—"}
                icon={Hash}
              />

              <InfoBox
                label="Token Number"
                value={bookedAppointment.tokenNumber ?? "—"}
                icon={ClipboardList}
              />

              <InfoBox
                label="Appointment Date"
                value={formatDate(bookedAppointment.appointmentDate)}
                icon={CalendarDays}
              />

              <InfoBox
                label="Appointment Time"
                value={bookedAppointment.appointmentTime || "—"}
                icon={Clock}
              />
            </div>

            {/* Payment Details */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-amber-200 bg-amber-50">
              <div className="flex items-start gap-3 border-b border-amber-200 px-5 py-4">
                <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
                  <CreditCard size={21} />
                </div>

                <div>
                  <h3 className="font-bold text-amber-900">
                    Manual UPI Payment
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-amber-800">
                    Use the unique payment reference below in the
                    UPI transaction note.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 p-5 sm:grid-cols-2">
                <div className="rounded-xl border border-amber-100 bg-white p-4">
                  <p className="text-xs font-medium text-slate-400">
                    Appointment Fee
                  </p>

                  <p className="mt-2 text-2xl font-bold text-slate-800">
                    {formatCurrency(
                      Number(
                        bookedAppointment.appointmentFee ||
                          appointmentFee
                      )
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-amber-100 bg-white p-4">
                  <p className="text-xs font-medium text-slate-400">
                    Payment Reference
                  </p>

                  <p className="mt-2 break-all text-xl font-bold tracking-wide text-blue-600">
                    {bookedAppointment.paymentReference || "—"}
                  </p>

                  <p className="mt-1 text-[11px] text-slate-400">
                    Enter this code in your UPI payment note.
                  </p>
                </div>
              </div>

              <div className="mx-5 mb-5 flex items-start gap-2 rounded-xl bg-amber-100/70 p-3 text-xs leading-5 text-amber-800">
                <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                Payment must be verified by the admin after
                checking the UPI transaction.
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => navigate("/payments")}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Go to Payments
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => navigate("/appointments")}
                className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                View Appointments
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const today = new Date().toLocaleDateString("en-CA");

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            <CalendarDays size={14} />
            Appointment Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Book Appointment
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Register a patient appointment with an available doctor.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/appointments")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50"
        >
          <ArrowLeft size={16} />
          Back to Appointments
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Patient & Doctor */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <UserRound size={20} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Patient & Doctor
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Select the patient and attending doctor.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <FieldLabel icon={UserRound}>Patient</FieldLabel>

              <select
                {...register("patient", { required: true })}
                disabled={loadingPatients}
                className={inputClass}
              >
                <option value="">
                  {loadingPatients
                    ? "Loading patients..."
                    : "Select Patient"}
                </option>

                {patients.map((patient) => (
                  <option key={patient._id} value={patient._id}>
                    {patient.patientId} - {patient.firstName}{" "}
                    {patient.lastName}
                  </option>
                ))}
              </select>

              <p className="mt-2 text-xs text-slate-400">
                Select an existing registered patient.
              </p>
            </div>

            <div>
              <FieldLabel icon={Stethoscope}>Doctor</FieldLabel>

              <select
                {...register("doctor", { required: true })}
                disabled={loadingDoctors}
                className={inputClass}
              >
                <option value="">
                  {loadingDoctors
                    ? "Loading doctors..."
                    : "Select Doctor"}
                </option>

                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor._id}>
                    Dr. {doctor.firstName} {doctor.lastName} -{" "}
                    {doctor.department}
                  </option>
                ))}
              </select>

              <p className="mt-2 text-xs text-slate-400">
                Select the doctor handling the consultation.
              </p>
            </div>
          </div>

          {selectedDoctor && (
            <div className="mt-5 grid gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white p-2 text-blue-600">
                  <Building2 size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Department</p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {selectedDoctor.department}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white p-2 text-blue-600">
                  <Stethoscope size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400">
                    Specialization
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-800">
                    {selectedDoctor.specialization || "Not specified"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Appointment Details */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <CalendarDays size={20} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Appointment Details
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Choose the date and consultation type.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <FieldLabel icon={CalendarDays}>
                Appointment Date
              </FieldLabel>

              <input
                type="date"
                min={today}
                {...register("appointmentDate", { required: true })}
                className={inputClass}
              />
            </div>

            <div>
              <FieldLabel icon={ClipboardList}>
                Consultation Type
              </FieldLabel>

              <select
                {...register("consultationType")}
                className={inputClass}
              >
                <option value="NEW">New Consultation</option>
                <option value="FOLLOW_UP">Follow-up</option>
                <option value="ONLINE">Online</option>
                <option value="EMERGENCY">Emergency</option>
              </select>
            </div>
          </div>

          {/* Fee */}
          {selectedDoctor && (
            <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-800">
                  Consultation Fee
                </p>

                <p className="mt-1 text-3xl font-bold text-slate-800">
                  {formatCurrency(appointmentFee)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {consultationType === "FOLLOW_UP"
                    ? "Follow-up consultation fee"
                    : "Doctor consultation fee"}
                </p>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600">
                <IndianRupee size={24} />
              </div>
            </div>
          )}
        </section>

        {/* Available Slots */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Clock size={20} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Available Time Slots
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Select an available appointment time.
              </p>
            </div>
          </div>

          {!doctorId || !date ? (
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
              <CalendarDays size={19} className="text-slate-400" />
              Select a doctor and date to view available slots.
            </div>
          ) : loadingSlots ? (
            <div className="flex items-center justify-center gap-3 rounded-xl bg-slate-50 p-8 text-sm text-slate-500">
              <RefreshCw size={18} className="animate-spin text-blue-600" />
              Loading available slots...
            </div>
          ) : slots.length === 0 ? (
            <div className="flex items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-5 text-sm text-red-600">
              <AlertCircle size={19} />
              No available slots for this date.
            </div>
          ) : (
            <>
              <div className="mb-4 flex flex-wrap gap-3 text-xs">
                <span className="flex items-center gap-2 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-white ring-1 ring-slate-300" />
                  Available
                </span>
                <span className="flex items-center gap-2 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  Selected
                </span>
                <span className="flex items-center gap-2 text-slate-500">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                  Booked
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                {slots.map((slot) => {
                  const isSelected = selectedSlot === slot.time;

                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={!slot.available}
                      onClick={() =>
                        slot.available && selectSlot(slot.time)
                      }
                      className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                        !slot.available
                          ? "cursor-not-allowed border-slate-100 bg-slate-100 text-slate-400"
                          : isSelected
                            ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-100"
                            : "border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
                      }`}
                    >
                      <Clock size={14} />
                      {slot.time}
                    </button>
                  );
                })}
              </div>

              {selectedSlot && (
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 size={17} />
                  Selected appointment time: {selectedSlot}
                </div>
              )}
            </>
          )}

          <input
            type="hidden"
            {...register("appointmentTime", { required: true })}
          />
        </section>

        {/* Priority and Reason */}
        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <ClipboardList size={20} />
            </div>

            <div>
              <h2 className="font-bold text-slate-800">
                Additional Information
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Set appointment priority and reason.
              </p>
            </div>
          </div>

          <div>
            <FieldLabel icon={AlertCircle}>Priority</FieldLabel>

            <select
              {...register("priority")}
              className={inputClass}
            >
              <option value="NORMAL">Normal</option>
              <option value="URGENT">Urgent</option>
              <option value="EMERGENCY">Emergency</option>
            </select>
          </div>

          <div className="mt-5">
            <FieldLabel icon={ClipboardList}>
              Reason for Appointment
            </FieldLabel>

            <textarea
              rows={4}
              {...register("reason")}
              placeholder="Enter reason for appointment..."
              className={`${inputClass} resize-none`}
            />
          </div>
        </section>

        {/* Payment Information */}
        <section className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
              <Wallet size={21} />
            </div>

            <div>
              <h3 className="font-bold text-amber-900">
                Manual UPI Payment
              </h3>
              <p className="mt-1 text-sm leading-6 text-amber-800">
                After booking, a unique payment reference will be
                generated for this appointment. The payment will
                remain pending until verified by the admin.
              </p>
            </div>
          </div>
        </section>

        {/* Submit */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/appointments")}
            className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <RefreshCw size={17} className="animate-spin" />
                Booking Appointment...
              </>
            ) : (
              <>
                <CheckCircle2 size={17} />
                Book Appointment
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAppointment;
