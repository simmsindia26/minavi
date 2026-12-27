
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  ArrowLeft, ArrowRight, CalendarDays, Clock3, Search,
  Stethoscope, IndianRupee, MapPin, CheckCircle2,
  UserRound, GraduationCap, ShieldCheck, Video,
  RefreshCw, ChevronRight, ClipboardCheck, Sparkles,
  Check, CalendarCheck,
} from "lucide-react";
import api from "../../api/axios";

interface Doctor {
  _id: string;
  doctorId: string;
  firstName: string;
  lastName: string;
  department: string;
  specialization: string;
  qualification: string;
  consultationFee: number;
  followUpFee: number;
  consultationStatus: string;
  acceptAppointments: boolean;
  photo?: string;
}

interface AppointmentForm {
  doctor: string;
  consultationType: "NEW" | "FOLLOW_UP" | "ONLINE" | "EMERGENCY";
  appointmentDate: string;
  appointmentTime: string;
}

const BookAppointment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const followUpDoctor = searchParams.get("doctor");
  const followUpDateParam = searchParams.get("date");
  const isFollowUp = Boolean(followUpDoctor && followUpDateParam);
  const followUpDate = followUpDateParam?.substring(0, 10) || "";

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentForm>({
    defaultValues: {
      doctor: followUpDoctor || "",
      consultationType: isFollowUp ? "FOLLOW_UP" : "NEW",
      appointmentDate: followUpDate,
      appointmentTime: "",
    },
  });

  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [slots, setSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [search, setSearch] = useState("");

  const selectedDoctorId = watch("doctor");
  const selectedDate = watch("appointmentDate");
  const selectedTime = watch("appointmentTime");
  const consultationType = watch("consultationType");

  const today = new Date().toLocaleDateString("en-CA");

  const loadDoctors = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get("/patient/doctors");
      setDoctors(res.data?.data || []);
    } catch (error) {
      console.error("Unable to load doctors:", error);
      toast.error("Unable to load doctors");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadSlots = useCallback(async (doctorId: string, date: string) => {
    if (!doctorId || !date) {
      setSlots([]);
      return;
    }

    try {
      setLoadingSlots(true);
      setSlots([]);
      setValue("appointmentTime", "");

      const res = await api.get(
        `/patient/available-slots?doctor=${encodeURIComponent(
          doctorId
        )}&date=${encodeURIComponent(date)}`
      );

      setSlots(res.data?.data || []);
    } catch (error: any) {
      console.error("Slot loading error:", error);
      setSlots([]);
      toast.error(
        error.response?.data?.message || "Unable to load available slots"
      );
    } finally {
      setLoadingSlots(false);
    }
  }, [setValue]);

  useEffect(() => {
    loadDoctors();
  }, [loadDoctors]);

  useEffect(() => {
    if (!isFollowUp) return;

    if (followUpDoctor) {
      setValue("doctor", followUpDoctor, { shouldValidate: true });
    }

    if (followUpDate) {
      setValue("appointmentDate", followUpDate, { shouldValidate: true });
    }

    setValue("consultationType", "FOLLOW_UP", { shouldValidate: true });
  }, [isFollowUp, followUpDoctor, followUpDate, setValue]);

  useEffect(() => {
    if (selectedDoctorId && selectedDate) {
      loadSlots(selectedDoctorId, selectedDate);
    } else {
      setSlots([]);
    }
  }, [selectedDoctorId, selectedDate, loadSlots]);

  const filteredDoctors = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return doctors;

    return doctors.filter((doctor) => {
      const searchable = [
        doctor.firstName,
        doctor.lastName,
        doctor.specialization,
        doctor.department,
        doctor.qualification,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchable.includes(keyword);
    });
  }, [doctors, search]);

  const selectedDoctor = doctors.find(
    (doctor) => doctor._id === selectedDoctorId
  );

  const selectedFee = selectedDoctor
    ? isFollowUp
      ? selectedDoctor.followUpFee
      : selectedDoctor.consultationFee
    : 0;

  const selectDoctor = (doctorId: string) => {
    if (isFollowUp) return;

    setValue("doctor", doctorId, { shouldValidate: true });
    setValue("appointmentTime", "");
    setSlots([]);
  };

  const formatDate = (date: string) => {
    if (!date) return "—";

    return new Date(`${date.substring(0, 10)}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  const onSubmit = async (data: AppointmentForm) => {
    try {
      if (!data.doctor) return toast.error("Please select a doctor");
      if (!data.appointmentDate) return toast.error("Please select a date");
      if (!data.appointmentTime) return toast.error("Please select a time");

      const type = isFollowUp ? "FOLLOW_UP" : data.consultationType;

      const payload = {
        doctor: data.doctor,
        appointmentDate: data.appointmentDate,
        appointmentTime: data.appointmentTime,
        consultationType: type,
      };

      const response = await api.post("/patient/book-appointment", payload);

      toast.success(
        isFollowUp
          ? "Follow-up appointment booked successfully"
          : "Appointment booked successfully"
      );

      navigate("/appointment-payment", {
        state: {
          appointmentId:
            response.data?.data?._id ||
            response.data?.data?.id ||
            "",
          appointmentNumber:
            response.data?.data?.appointmentNumber || "",
          doctorId: data.doctor,
          doctorName: selectedDoctor
            ? `Dr. ${selectedDoctor.firstName} ${selectedDoctor.lastName}`
            : "",
          specialization: selectedDoctor?.specialization || "",
          department: selectedDoctor?.department || "",
          appointmentDate: data.appointmentDate,
          appointmentTime: data.appointmentTime,
          consultationType: type,
          appointmentFee: selectedFee,
        },
      });
    } catch (error: any) {
      console.error("Booking error:", error);
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  const activeStep = !selectedDoctor
    ? 1
    : !selectedDate || !selectedTime
      ? 2
      : 3;

  if (loading) {
    return (
      <div className="grid min-h-[65vh] place-items-center bg-[#f4f9f9]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-teal-100 border-t-teal-700" />
          <p className="mt-4 text-sm font-semibold text-slate-500">
            Preparing your appointment experience...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0f766e] via-[#115e59] to-[#164e63] px-6 py-9 text-white shadow-[0_10px_0_#d4e9e3] sm:px-10 sm:py-12">
          <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-36 right-1/4 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-100 transition hover:text-white"
              >
                <ArrowLeft size={17} />
                Back
              </button>

              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.18em] text-cyan-100">
                <Sparkles size={14} />
                MINAVI Health Care
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {isFollowUp
                  ? "Schedule Your Follow-up"
                  : "Book Your Consultation"}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-teal-50/90 sm:text-base">
                {isFollowUp
                  ? "Your doctor has recommended a follow-up. Choose an available time to continue your care journey."
                  : "Choose your doctor, find a convenient time and confirm your appointment in a few simple steps."}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
                <ShieldCheck size={23} />
              </div>
              <div>
                <p className="text-sm font-bold">Patient Appointment Portal</p>
                <p className="mt-1 text-xs text-teal-100">
                  Simple · Secure · Convenient
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROGRESS */}
        <section className="rounded-2xl border border-teal-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-3 gap-3">
            {[
              { n: 1, title: "Choose Doctor", sub: "Find your physician" },
              { n: 2, title: "Date & Time", sub: "Select a time slot" },
              { n: 3, title: "Review", sub: "Confirm details" },
            ].map((step) => {
              const done = activeStep > step.n;
              const active = activeStep === step.n;

              return (
                <div key={step.n} className="relative flex items-center gap-3">
                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-extrabold ${
                      done
                        ? "bg-teal-700 text-white"
                        : active
                          ? "bg-teal-50 text-teal-800 ring-2 ring-teal-600"
                          : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {done ? <Check size={19} /> : `0${step.n}`}
                  </div>

                  <div className="hidden min-w-0 sm:block">
                    <p
                      className={`text-sm font-bold ${
                        active || done ? "text-slate-900" : "text-slate-400"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {step.sub}
                    </p>
                  </div>

                  {step.n !== 3 && (
                    <div
                      className={`absolute -right-2 top-1/2 hidden h-px w-5 translate-x-1/2 sm:block ${
                        done ? "bg-teal-500" : "bg-slate-200"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* FOLLOW-UP NOTICE */}
        {isFollowUp && (
          <section className="flex items-center gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-amber-700">
              <RefreshCw size={23} />
            </div>
            <div>
              <h2 className="font-bold text-amber-950">
                Doctor-recommended follow-up
              </h2>
              <p className="mt-1 text-sm text-amber-800">
                Recommended date: <strong>{formatDate(followUpDate)}</strong>
              </p>
              <p className="mt-1 text-xs text-amber-700">
                Your doctor and date have been preselected.
              </p>
            </div>
          </section>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

          {/* DOCTOR SELECTION */}
          <section className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">
                  Step 01 · Physician
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {isFollowUp ? "Your Doctor" : "Choose Your Doctor"}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Select the physician you would like to consult.
                </p>
              </div>

              <span className="w-fit rounded-full bg-teal-50 px-4 py-2 text-xs font-bold text-teal-800">
                {doctors.length} doctor{doctors.length !== 1 ? "s" : ""} listed
              </span>
            </div>

            {!isFollowUp && (
              <div className="relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by doctor, specialization or department..."
                  className="h-13 w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-sm outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10"
                />
              </div>
            )}

            {filteredDoctors.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-teal-200 bg-white px-5 py-14 text-center">
                <Stethoscope size={36} className="mx-auto text-slate-300" />
                <p className="mt-4 font-bold text-slate-800">No doctors found</p>
                <p className="mt-1 text-sm text-slate-500">
                  Try another search term.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 lg:grid-cols-2">
                {filteredDoctors.map((doctor) => {
                  const selected = selectedDoctorId === doctor._id;
                  const unavailable = !doctor.acceptAppointments;
                  const fee = isFollowUp
                    ? doctor.followUpFee
                    : doctor.consultationFee;

                  return (
                    <button
                      type="button"
                      key={doctor._id}
                      disabled={isFollowUp || unavailable}
                      onClick={() => selectDoctor(doctor._id)}
                      className={`group relative w-full overflow-hidden rounded-3xl border bg-white p-5 text-left transition duration-300 sm:p-6 ${
                        selected
                          ? "border-teal-600 ring-2 ring-teal-600/15 shadow-[0_8px_0_#cde5dc]"
                          : "border-slate-200 shadow-[0_6px_0_#e5eeee] hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_9px_0_#d6eae4]"
                      } ${
                        unavailable && !isFollowUp
                          ? "cursor-not-allowed opacity-60"
                          : ""
                      }`}
                    >
                      {selected && (
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-teal-700 px-3 py-1.5 text-[10px] font-extrabold tracking-wider text-white">
                          <CheckCircle2 size={12} />
                          SELECTED
                        </span>
                      )}

                      <div className="flex items-start gap-4">
                        {doctor.photo ? (
                          <img
                            src={doctor.photo}
                            alt={`Dr. ${doctor.firstName} ${doctor.lastName}`}
                            className="h-20 w-20 shrink-0 rounded-2xl object-cover ring-4 ring-teal-50 sm:h-24 sm:w-24"
                          />
                        ) : (
                          <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-100 text-teal-700 sm:h-24 sm:w-24">
                            <Stethoscope size={34} />
                          </div>
                        )}

                        <div className="min-w-0 flex-1 pr-2">
                          <h3 className="text-lg font-extrabold text-slate-900">
                            Dr. {doctor.firstName} {doctor.lastName}
                          </h3>
                          <p className="mt-1 text-sm font-bold text-teal-700">
                            {doctor.specialization}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                            <MapPin size={13} />
                            {doctor.department}
                          </div>
                          <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                            <GraduationCap size={14} />
                            {doctor.qualification}
                          </div>
                        </div>

                        <div
                          className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                            selected
                              ? "border-teal-700 bg-teal-700 text-white"
                              : "border-slate-300 text-transparent"
                          }`}
                        >
                          {selected && <Check size={14} />}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            {isFollowUp ? "Follow-up fee" : "Consultation fee"}
                          </p>
                          <p className="mt-1 flex items-center gap-1 text-xl font-extrabold text-slate-900">
                            <IndianRupee size={18} />
                            {fee ?? 0}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold ${
                            doctor.acceptAppointments
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {doctor.acceptAppointments
                            ? "Accepting appointments"
                            : "Currently unavailable"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <input
              type="hidden"
              {...register("doctor", {
                required: "Please select a doctor",
              })}
            />

            {errors.doctor && (
              <p className="text-sm font-medium text-red-600">
                {errors.doctor.message}
              </p>
            )}
          </section>

          {/* DATE AND TIME */}
          {selectedDoctor && (
            <section className="space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">
                  Step 02 · Schedule
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Select Date & Time
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Choose a convenient date and one of the available appointment slots.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_7px_0_#e3eeee]">
                <div className="flex items-center gap-3 bg-gradient-to-r from-teal-50 to-cyan-50 p-5 sm:px-7">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-teal-700 shadow-sm">
                    <UserRound size={22} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-500">
                      Selected physician
                    </p>
                    <p className="truncate font-extrabold text-slate-900">
                      Dr. {selectedDoctor.firstName} {selectedDoctor.lastName}
                    </p>
                    <p className="text-xs text-teal-700">
                      {selectedDoctor.specialization}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Consultation Type
                      </label>
                      <div className="relative">
                        <Stethoscope
                          size={17}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <select
                          {...register("consultationType")}
                          disabled={isFollowUp}
                          className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 disabled:bg-slate-100"
                        >
                          <option value="NEW">New Consultation</option>
                          <option value="FOLLOW_UP">Follow-up Consultation</option>
                          <option value="ONLINE">Online Consultation</option>
                          <option value="EMERGENCY">Emergency Consultation</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">
                        Appointment Date
                      </label>
                      <div className="relative">
                        <CalendarDays
                          size={17}
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                        <input
                          type="date"
                          min={today}
                          {...register("appointmentDate", {
                            required: "Please select a date",
                            validate: (value) =>
                              value >= today || "Please select today or a future date",
                          })}
                          className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 disabled:bg-slate-100"
                        />
                      </div>
                      {errors.appointmentDate && (
                        <p className="mt-1 text-xs text-red-600">
                          {errors.appointmentDate.message}
                        </p>
                      )}
                      {isFollowUp && (
                        <p className="mt-2 text-xs text-amber-700">
                          Recommended date. You can choose another date if no slots are available.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* TIME SLOTS */}
                  <div className="mt-8 border-t border-slate-100 pt-6">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Clock3 size={19} className="text-teal-700" />
                        <h3 className="font-extrabold text-slate-900">
                          Available Time Slots
                        </h3>
                      </div>
                      {selectedDate && (
                        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                          {formatDate(selectedDate)}
                        </span>
                      )}
                    </div>

                    {!selectedDate ? (
                      <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
                        <CalendarDays size={30} className="mx-auto text-slate-300" />
                        <p className="mt-3 text-sm text-slate-500">
                          Select a date to see available time slots.
                        </p>
                      </div>
                    ) : loadingSlots ? (
                      <div className="rounded-2xl border border-slate-100 p-8 text-center">
                        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-teal-100 border-t-teal-700" />
                        <p className="mt-3 text-sm text-slate-500">
                          Checking available slots...
                        </p>
                      </div>
                    ) : slots.length === 0 ? (
                      <div className="rounded-2xl border border-dashed border-amber-200 bg-amber-50 p-8 text-center">
                        <Clock3 size={30} className="mx-auto text-amber-500" />
                        <p className="mt-3 font-bold text-amber-900">
                          No slots available
                        </p>
                        <p className="mt-1 text-sm text-amber-700">
                          Please select another date.
                        </p>
                      </div>
                    ) : (
                      <>
                        <p className="mb-4 text-xs text-slate-500">
                          Select one available time slot.
                        </p>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                          {slots.map((slot) => (
                            <label key={slot} className="cursor-pointer">
                              <input
                                type="radio"
                                value={slot}
                                {...register("appointmentTime", {
                                  required: "Please select a time slot",
                                })}
                                className="peer sr-only"
                              />
                              <div className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-sm font-bold text-slate-600 transition hover:border-teal-400 peer-checked:border-teal-800 peer-checked:bg-teal-800 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-teal-700/20">
                                <Clock3 size={15} />
                                {slot}
                              </div>
                            </label>
                          ))}
                        </div>
                      </>
                    )}

                    {errors.appointmentTime && (
                      <p className="mt-3 text-xs text-red-600">
                        {errors.appointmentTime.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* APPOINTMENT SUMMARY */}
          {selectedDoctor && selectedDate && selectedTime && (
            <section className="space-y-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-teal-700">
                  Step 03 · Final review
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Review Your Appointment
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Make sure your details are correct before continuing.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-[0_7px_0_#d9ebe5]">
                <div className="flex items-center gap-3 bg-[#0f766e] p-5 text-white sm:px-7">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
                    <ClipboardCheck size={23} />
                  </div>
                  <div>
                    <h3 className="font-extrabold">Appointment Summary</h3>
                    <p className="mt-0.5 text-xs text-teal-100">
                      Your booking details at a glance
                    </p>
                  </div>
                  <CheckCircle2 className="ml-auto" size={24} />
                </div>

                <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-7">
                  <div className="space-y-5">
                    <Summary
                      label="DOCTOR"
                      value={`Dr. ${selectedDoctor.firstName} ${selectedDoctor.lastName}`}
                      sub={selectedDoctor.specialization}
                    />
                    <Summary
                      label="DEPARTMENT"
                      value={selectedDoctor.department}
                    />
                  </div>
                  <div className="space-y-5">
                    <Summary
                      label="DATE & TIME"
                      value={formatDate(selectedDate)}
                      sub={selectedTime}
                    />
                    <Summary
                      label="CONSULTATION TYPE"
                      value={
                        isFollowUp
                          ? "Follow-up Consultation"
                          : consultationType.replace("_", " ")
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-teal-50/70 p-5 sm:flex-row sm:items-center sm:px-7">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      {isFollowUp ? "Follow-up fee" : "Consultation fee"}
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-2xl font-extrabold text-teal-900">
                      <IndianRupee size={21} />
                      {selectedFee ?? 0}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-teal-800">
                    <CheckCircle2 size={17} />
                    Ready for confirmation
                  </span>
                </div>
              </div>
            </section>
          )}

          {/* FORM ACTIONS */}
          <div className="flex flex-col-reverse justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-600 transition hover:border-teal-300 hover:text-teal-800"
            >
              <ArrowLeft size={17} />
              Go Back
            </button>

            <button
              type="submit"
              disabled={
                isSubmitting ||
                !selectedDoctor ||
                !selectedDate ||
                !selectedTime ||
                loadingSlots
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-7 py-4 text-sm font-extrabold text-white shadow-[0_5px_0_#0b514d] transition hover:-translate-y-0.5 hover:bg-[#115e59] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Processing Booking...
                </>
              ) : (
                <>
                  {isFollowUp ? "Confirm Follow-up" : "Continue to Payment"}
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>
        </form>

        {/* TRUST STRIP */}
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 rounded-2xl border border-slate-100 bg-white p-5 text-xs font-semibold text-slate-500 shadow-sm">
          <span className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-teal-700" />
            Patient-focused care
          </span>
          <span className="flex items-center gap-2">
            <CalendarCheck size={16} className="text-teal-700" />
            Easy appointment scheduling
          </span>
          <span className="flex items-center gap-2">
            <Video size={16} className="text-teal-700" />
            Online consultation options
          </span>
        </div>
      </div>
    </div>
  );
};

function Summary({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div>
      <p className="text-[10px] font-extrabold tracking-wider text-slate-400">
        {label}
      </p>
      <p className="mt-1 font-extrabold text-slate-900">{value}</p>
      {sub && <p className="mt-1 text-sm text-slate-500">{sub}</p>}
    </div>
  );
}

export default BookAppointment;
