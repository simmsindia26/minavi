
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  UserRound,
  Phone,
  CalendarDays,
  Droplets,
  MapPin,
  Save,
  UserPlus,
  ShieldCheck,
  Users,
} from "lucide-react";
import api from "../../api/axios";

interface PatientForm {
  firstName: string;
  lastName: string;
  mobile: string;
  age: number;
  gender: string;
  bloodGroup: string;
  address: string;
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700";

const AddPatient = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PatientForm>();

  const onSubmit = async (data: PatientForm) => {
    try {
      await api.post("/patients", data);

      toast.success("Patient Registered Successfully");
      navigate("/patients");
    } catch (error: any) {
      console.error("Patient registration error:", error);

      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate("/patients")}
            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <div className="mb-1">
              <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600">
                Patient Management
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Register New Patient
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Add patient details to Minavi Health Care.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={16} className="text-emerald-500" />
          Secure patient registration
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >

        {/* PERSONAL INFORMATION */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <UserRound size={21} />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-800">
                  Personal Information
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Enter the patient's basic information
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {/* FIRST NAME */}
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

                {errors.firstName && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              {/* LAST NAME */}
              <div>
                <label className={labelClass}>
                  Last Name
                </label>

                <input
                  placeholder="Enter last name"
                  {...register("lastName")}
                  className={inputClass}
                />
              </div>

              {/* MOBILE */}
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
                    type="tel"
                    placeholder="Enter mobile number"
                    {...register("mobile", {
                      required: "Mobile number is required",
                    })}
                    className={`${inputClass} pl-11`}
                  />
                </div>

                {errors.mobile && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.mobile.message}
                  </p>
                )}
              </div>

              {/* AGE */}
              <div>
                <label className={labelClass}>
                  Age <span className="text-red-500">*</span>
                </label>

                <div className="relative">
                  <CalendarDays
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="number"
                    min="0"
                    max="120"
                    placeholder="Enter age"
                    {...register("age", {
                      required: "Age is required",
                      valueAsNumber: true,
                      min: {
                        value: 0,
                        message: "Age cannot be negative",
                      },
                      max: {
                        value: 120,
                        message: "Please enter a valid age",
                      },
                    })}
                    className={`${inputClass} pl-11`}
                  />
                </div>

                {errors.age && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.age.message}
                  </p>
                )}
              </div>

              {/* GENDER */}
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
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>

                {errors.gender && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.gender.message}
                  </p>
                )}
              </div>

              {/* BLOOD GROUP */}
              <div>
                <label className={labelClass}>
                  Blood Group
                </label>

                <div className="relative">
                  <Droplets
                    size={17}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <select
                    {...register("bloodGroup")}
                    className={`${inputClass} pl-11`}
                  >
                    <option value="">Select Blood Group</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ADDRESS INFORMATION */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="px-5 py-5 sm:px-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
                <MapPin size={21} />
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-800">
                  Address Information
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Patient's residential address
                </p>
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Full Address
              </label>

              <textarea
                rows={4}
                placeholder="Enter house number, street, locality, city and PIN code..."
                {...register("address")}
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>
        </section>

        {/* REGISTRATION NOTE */}
        <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">
            <Users size={18} />
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-800">
              Patient Registration
            </h4>

            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Please ensure that the patient's information is accurate before submitting the registration.
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="sticky bottom-0 z-10 flex flex-col-reverse gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <p className="hidden text-xs text-slate-500 sm:block">
            <span className="text-red-500">*</span> Required fields
          </p>

          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/patients")}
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
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Saving Patient...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Register Patient
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddPatient;
