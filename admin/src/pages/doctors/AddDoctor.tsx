
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Stethoscope,
  IndianRupee,
  Settings2,
  ShieldCheck,
  Save,
  Languages,
  FileText,
  CalendarDays,
  Phone,
  Mail,
  BriefcaseMedical,
  BadgeCheck,
  Clock3,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface DoctorForm {
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  mobile: string;
  email: string;
  department: string;
  specialization: string;
  qualification: string;
  registrationNumber: string;
  experience: number;
  consultationFee: number;
  followUpFee: number;
  biography: string;
  languages: string;
  consultationStatus: string;
  acceptAppointments: boolean;
  enableLogin: boolean;
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700";

const AddDoctor = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DoctorForm>({
    defaultValues: {
      consultationStatus: "AVAILABLE",
      acceptAppointments: true,
      enableLogin: true,
      experience: 0,
      consultationFee: 0,
      followUpFee: 0,
    },
  });

  const onSubmit = async (data: DoctorForm) => {
    try {
      const res = await api.post("/doctors", data);

      if (data.enableLogin) {
        const login = await api.patch(
          `/doctors/${res.data.data._id}/enable-login`
        );

        alert(
          `Doctor Login Created\n\nUsername : ${login.data.data.username}\nPassword : ${login.data.data.password}`
        );
      }

      toast.success("Doctor Created Successfully");
      navigate("/doctors");
    } catch (err: any) {
      console.error("Create doctor error:", err);

      toast.error(
        err.response?.data?.message ||
          "Unable to create doctor"
      );
    }
  };

  const SectionHeader = ({
    icon: Icon,
    title,
    subtitle,
  }: {
    icon: React.ElementType;
    title: string;
    subtitle: string;
  }) => (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon size={21} />
      </div>
      <div>
        <h3 className="text-base font-bold text-slate-800">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-slate-500">
          {subtitle}
        </p>
      </div>
    </div>
  );

  const FieldError = ({ message }: { message?: string }) =>
    message ? (
      <p className="mt-1.5 text-xs font-medium text-red-500">
        {message}
      </p>
    ) : null;

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate("/doctors")}
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Doctor Management
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Add New Doctor
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Register a doctor and configure their consultation profile.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={16} className="text-emerald-500" />
          Secure doctor registration
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Personal Information */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <SectionHeader
              icon={UserRound}
              title="Personal Information"
              subtitle="Basic details and contact information of the doctor"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  placeholder="Enter first name"
                  {...register("firstName", {
                    required: "First name is required",
                  })}
                  className={inputClass}
                />
                <FieldError message={errors.firstName?.message} />
              </div>

              <div>
                <label className={labelClass}>Last Name</label>
                <input
                  placeholder="Enter last name"
                  {...register("lastName")}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Gender <span className="text-red-500">*</span>
                </label>
                <select
                  {...register("gender", {
                    required: "Gender is required",
                  })}
                  className={inputClass}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <FieldError message={errors.gender?.message} />
              </div>

              <div>
                <label className={labelClass}>Date of Birth</label>
                <div className="relative">
                  <CalendarDays
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="date"
                    {...register("dob")}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Phone
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    placeholder="Enter mobile number"
                    {...register("mobile", {
                      required: "Mobile number is required",
                    })}
                    className={`${inputClass} pl-11`}
                  />
                </div>
                <FieldError message={errors.mobile?.message} />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="email"
                    placeholder="doctor@example.com"
                    {...register("email")}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Professional Information */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <SectionHeader
              icon={Stethoscope}
              title="Professional Information"
              subtitle="Medical qualifications, specialization and experience"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Department <span className="text-red-500">*</span>
                </label>
                <input
                  placeholder="e.g. Cardiology"
                  {...register("department", {
                    required: "Department is required",
                  })}
                  className={inputClass}
                />
                <FieldError message={errors.department?.message} />
              </div>

              <div>
                <label className={labelClass}>
                  Specialization <span className="text-red-500">*</span>
                </label>
                <input
                  placeholder="Enter specialization"
                  {...register("specialization", {
                    required: "Specialization is required",
                  })}
                  className={inputClass}
                />
                <FieldError message={errors.specialization?.message} />
              </div>

              <div>
                <label className={labelClass}>
                  Qualification <span className="text-red-500">*</span>
                </label>
                <input
                  placeholder="e.g. MBBS, MD"
                  {...register("qualification", {
                    required: "Qualification is required",
                  })}
                  className={inputClass}
                />
                <FieldError message={errors.qualification?.message} />
              </div>

              <div>
                <label className={labelClass}>
                  Medical Registration Number{" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  placeholder="Enter registration number"
                  {...register("registrationNumber", {
                    required: "Registration number is required",
                  })}
                  className={inputClass}
                />
                <FieldError
                  message={errors.registrationNumber?.message}
                />
              </div>

              <div>
                <label className={labelClass}>Experience (Years)</label>
                <div className="relative">
                  <BriefcaseMedical
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder="Years of experience"
                    {...register("experience", {
                      valueAsNumber: true,
                      min: {
                        value: 0,
                        message: "Experience cannot be negative",
                      },
                    })}
                    className={`${inputClass} pl-11`}
                  />
                </div>
                <FieldError message={errors.experience?.message} />
              </div>

              <div>
                <label className={labelClass}>Languages</label>
                <div className="relative">
                  <Languages
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    placeholder="English, Hindi, Odia"
                    {...register("languages")}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Biography</label>
                <div className="relative">
                  <FileText
                    size={17}
                    className="pointer-events-none absolute left-4 top-4 text-slate-400"
                  />
                  <textarea
                    rows={4}
                    placeholder="Write a brief professional biography..."
                    {...register("biography")}
                    className={`${inputClass} resize-y pl-11`}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fees */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="px-5 py-5 sm:px-7">
            <SectionHeader
              icon={IndianRupee}
              title="Consultation Fees"
              subtitle="Configure standard and follow-up consultation charges"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Consultation Fee
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
                    ₹
                  </span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    {...register("consultationFee", {
                      valueAsNumber: true,
                      min: {
                        value: 0,
                        message: "Fee cannot be negative",
                      },
                    })}
                    className={`${inputClass} pl-9`}
                  />
                </div>
                <FieldError message={errors.consultationFee?.message} />
              </div>

              <div>
                <label className={labelClass}>Follow-up Fee</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-semibold text-slate-500">
                    ₹
                  </span>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    {...register("followUpFee", {
                      valueAsNumber: true,
                      min: {
                        value: 0,
                        message: "Fee cannot be negative",
                      },
                    })}
                    className={`${inputClass} pl-9`}
                  />
                </div>
                <FieldError message={errors.followUpFee?.message} />
              </div>
            </div>
          </div>
        </section>

        {/* Consultation Settings */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="px-5 py-5 sm:px-7">
            <SectionHeader
              icon={Settings2}
              title="Consultation Settings"
              subtitle="Manage availability, appointments and account access"
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Consultation Status
                </label>
                <select
                  {...register("consultationStatus")}
                  className={inputClass}
                >
                  <option value="AVAILABLE">Available</option>
                  <option value="BUSY">Busy</option>
                  <option value="OFFLINE">Offline</option>
                  <option value="ON_LEAVE">On Leave</option>
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/30">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <CalendarDays size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Accept Appointments
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Allow patients to book appointments
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  {...register("acceptAppointments")}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/30 sm:col-span-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <ShieldCheck size={19} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Enable Doctor Login
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Automatically create login credentials for this doctor
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  {...register("enableLogin")}
                  className="h-5 w-5 accent-blue-600"
                />
              </label>
            </div>
          </div>
        </section>

        {/* Footer Actions */}
        <div className="sticky bottom-0 z-10 flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <p className="hidden text-xs text-slate-500 sm:block">
            <span className="text-red-500">*</span> Required fields
          </p>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/doctors")}
              className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Clock3 size={17} className="animate-spin" />
                  Saving Doctor...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Create Doctor
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddDoctor;
