import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  User,
  CalendarDays,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  HeartPulse,
  UserRound,
  ClipboardList,
  KeyRound,
} from "lucide-react";
import api from "../../api/axios";

interface RegisterForm {
  firstName: string;
  lastName: string;
  gender: string;
  dob: string;
  mobile: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const calculateAge = (dob: string): number | "" => {
  if (!dob) return "";

  const birthDate = new Date(`${dob}T00:00:00`);
  const today = new Date();

  if (
    Number.isNaN(birthDate.getTime()) ||
    birthDate > today
  ) {
    return "";
  }

  let age =
    today.getFullYear() -
    birthDate.getFullYear();

  const birthdayNotReached =
    today.getMonth() < birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate());

  if (birthdayNotReached) {
    age--;
  }

  return age >= 0 ? age : "";
};

const getTodayDate = (): string => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>();

  const password = watch("password");
  const dob = watch("dob");
  const age = calculateAge(dob || "");

  const onSubmit = async (data: RegisterForm) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const calculatedAge = calculateAge(data.dob);

    if (calculatedAge === "") {
      toast.error("Please select a valid date of birth");
      return;
    }

    try {
      const res = await api.post("/patient-auth/register", {
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        gender: data.gender,
        dob: data.dob,
        age: calculatedAge,
        mobile: data.mobile.trim(),
        email: data.email.trim(),
        password: data.password,
      });

      const loginData = res.data.data;

      if (!loginData?.token) {
        throw new Error(
          "Registration response did not contain a token"
        );
      }

      localStorage.setItem("patientToken", loginData.token);

      localStorage.setItem(
        "patient",
        JSON.stringify(loginData.patient)
      );

      toast.success("Patient account created successfully");

      navigate("/patient/register-success", {
        state: {
          ...loginData,
          patientId: loginData.credentials?.patientId,
          password: loginData.credentials?.password,
        },
      });
    } catch (err: any) {
      console.error("Patient registration error:", err);

      toast.error(
        err.response?.data?.message ||
          err.message ||
          "Registration failed"
      );
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-800 outline-none transition
    placeholder:text-slate-400
    ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50"
        : "border-slate-200 hover:border-teal-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const errorClass =
    "mt-1.5 flex items-center gap-1 text-xs font-medium text-red-500";

  const sectionHeading = (
    icon: React.ReactNode,
    title: string,
    description: string
  ) => (
    <div className="mb-5 flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        {icon}
      </div>

      <div>
        <h2 className="text-base font-bold text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* Back navigation */}
        <div className="mb-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-[0.75fr_1.25fr]">

          {/* Left information panel */}
          <aside className="relative hidden overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-800 p-8 text-white lg:flex lg:flex-col lg:justify-between xl:p-10">

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border-[40px] border-white/5" />

            <div className="relative z-10">
              <Link to="/" className="inline-flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-lg">
                  <HeartPulse size={28} />
                </div>

                <div>
                  <p className="text-xl font-extrabold tracking-wide">
                    MINAVI
                  </p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-100">
                    Health Care
                  </p>
                </div>
              </Link>

              <div className="mt-20">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  <ShieldCheck size={14} />
                  Patient Portal
                </span>

                <h1 className="mt-6 text-4xl font-extrabold leading-tight xl:text-5xl">
                  Your health journey starts here.
                </h1>

                <p className="mt-5 max-w-sm text-sm leading-7 text-teal-50/90">
                  Create your patient account and get convenient access
                  to appointments, consultations, prescriptions and
                  your healthcare information.
                </p>
              </div>

              <div className="mt-12 space-y-5">
                {[
                  "Book and manage appointments",
                  "Access your consultation details",
                  "View prescriptions and follow-ups",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15">
                      <CheckCircle2 size={15} />
                    </div>
                    <span className="text-sm font-medium text-teal-50">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 border-t border-white/15 pt-5">
              <p className="text-xs text-teal-100">
                Your health matters. We are here to support you.
              </p>
            </div>
          </aside>

          {/* Registration form */}
          <div className="min-w-0">

            {/* Mobile branding */}
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 lg:hidden">
              <Link to="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white">
                  <HeartPulse size={22} />
                </div>
                <div>
                  <p className="font-extrabold tracking-wide text-slate-900">
                    MINAVI
                  </p>
                  <p className="text-[9px] font-semibold uppercase tracking-widest text-teal-700">
                    Health Care
                  </p>
                </div>
              </Link>

              <span className="rounded-full bg-teal-50 px-3 py-1.5 text-[10px] font-bold text-teal-700">
                PATIENT PORTAL
              </span>
            </div>

            {/* Form heading */}
            <div className="border-b border-slate-100 px-5 py-6 sm:px-8 sm:py-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1.5 text-xs font-bold text-teal-700">
                <UserRound size={14} />
                NEW PATIENT REGISTRATION
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Create Your Account
              </h1>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                Fill in your details to create your Minavi Health Care
                patient account.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-7 px-5 py-6 sm:px-8 sm:py-8"
            >

              {/* Personal Information */}
              <section>
                {sectionHeading(
                  <User size={20} />,
                  "Personal Information",
                  "Tell us a little about yourself."
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      First Name <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="text"
                      autoComplete="given-name"
                      placeholder="Enter first name"
                      {...register("firstName", {
                        required: "First name is required",
                        minLength: {
                          value: 2,
                          message: "At least 2 characters required",
                        },
                      })}
                      className={inputClass(!!errors.firstName)}
                    />

                    {errors.firstName && (
                      <p className={errorClass}>
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Last Name
                    </label>

                    <input
                      type="text"
                      autoComplete="family-name"
                      placeholder="Enter last name"
                      {...register("lastName")}
                      className={inputClass(!!errors.lastName)}
                    />

                    {errors.lastName && (
                      <p className={errorClass}>
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Gender <span className="text-red-500">*</span>
                    </label>

                    <select
                      {...register("gender", {
                        required: "Gender is required",
                      })}
                      className={`${inputClass(!!errors.gender)} appearance-none`}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>

                    {errors.gender && (
                      <p className={errorClass}>
                        {errors.gender.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Date of Birth <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <input
                        type="date"
                        max={getTodayDate()}
                        autoComplete="bday"
                        {...register("dob", {
                          required: "Date of birth is required",
                          validate: (value) =>
                            calculateAge(value) !== "" ||
                            "Please enter a valid date of birth",
                        })}
                        className={inputClass(!!errors.dob)}
                      />
                    </div>

                    {errors.dob && (
                      <p className={errorClass}>
                        {errors.dob.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      Age
                    </label>

                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <CalendarDays size={17} />
                        Automatically calculated from date of birth
                      </div>

                      <span className="font-bold text-teal-700">
                        {age === "" ? "--" : `${age} Years`}
                      </span>
                    </div>
                  </div>

                </div>
              </section>

              <div className="h-px bg-slate-100" />

              {/* Contact Information */}
              <section>
                {sectionHeading(
                  <Phone size={20} />,
                  "Contact Information",
                  "Provide your contact details so we can reach you."
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Mobile Number <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                        +91
                      </span>

                      <input
                        type="tel"
                        maxLength={10}
                        inputMode="numeric"
                        autoComplete="tel-national"
                        placeholder="10-digit mobile number"
                        {...register("mobile", {
                          required: "Mobile number is required",
                          pattern: {
                            value: /^[6-9]\d{9}$/,
                            message: "Enter a valid 10-digit Indian mobile number",
                          },
                        })}
                        onInput={(event) => {
                          event.currentTarget.value =
                            event.currentTarget.value
                              .replace(/\D/g, "")
                              .slice(0, 10);
                        }}
                        className={`${inputClass(!!errors.mobile)} pl-14`}
                      />
                    </div>

                    {errors.mobile && (
                      <p className={errorClass}>
                        {errors.mobile.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Email Address
                      <span className="ml-1 font-normal text-slate-400">
                        (Optional)
                      </span>
                    </label>

                    <input
                      type="email"
                      autoComplete="email"
                      placeholder="example@email.com"
                      {...register("email", {
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      className={inputClass(!!errors.email)}
                    />

                    {errors.email && (
                      <p className={errorClass}>
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                </div>
              </section>

              <div className="h-px bg-slate-100" />

              {/* Login Details */}
              <section>
                {sectionHeading(
                  <KeyRound size={20} />,
                  "Create Login Credentials",
                  "Set a secure password for your patient account."
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div>
                    <label className={labelClass}>
                      Password <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <Lock
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Minimum 6 characters"
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                        })}
                        className={`${inputClass(!!errors.password)} pl-11 pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-700"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    {errors.password && (
                      <p className={errorClass}>
                        {errors.password.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelClass}>
                      Confirm Password{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <Lock
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="Re-enter password"
                        {...register("confirmPassword", {
                          required: "Please confirm your password",
                          validate: (value) =>
                            value === password || "Passwords do not match",
                        })}
                        className={`${inputClass(
                          !!errors.confirmPassword
                        )} pl-11 pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-700"
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>

                    {errors.confirmPassword && (
                      <p className={errorClass}>
                        {errors.confirmPassword.message}
                      </p>
                    )}
                  </div>

                </div>
              </section>

              {/* Terms and Conditions */}
              <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-4 sm:p-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-teal-700"
                  />

                  <span className="text-xs leading-6 text-slate-600 sm:text-sm">
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      target="_blank"
                      className="font-bold text-teal-700 underline underline-offset-2"
                    >
                      Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy-policy"
                      target="_blank"
                      className="font-bold text-teal-700 underline underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              {/* Submit */}
              <div className="space-y-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Creating Your Account...
                    </>
                  ) : (
                    <>
                      Create Patient Account
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-2 text-xs text-slate-400">
                  <ShieldCheck size={15} className="text-teal-600" />
                  Your information is submitted securely.
                </p>
              </div>

              {/* Login */}
              <div className="border-t border-slate-100 pt-5 text-center">
                <p className="text-sm text-slate-500">
                  Already have a patient account?{" "}
                  <Link
                    to="/patient/login"
                    className="font-bold text-teal-700 transition hover:text-teal-900"
                  >
                    Login
                  </Link>
                </p>
              </div>

            </form>
          </div>
        </div>

        {/* Footer note */}
        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Minavi Health Care. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default Register;