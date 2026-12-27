import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  HeartPulse,
  UserRound,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CalendarCheck,
  ClipboardList,
  KeyRound,
} from "lucide-react";

import api from "../../api/axios";
import usePatientAuthStore from "../../store/patientAuthStore";

interface PatientLoginForm {
  patientId: string;
  password: string;
}

const PatientLogin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const login = usePatientAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PatientLoginForm>();

  const onSubmit = async (data: PatientLoginForm) => {
    try {
      const res = await api.post("/patient-auth/login", {
        patientId: data.patientId.trim(),
        password: data.password,
      });

      const loginData = res.data.data;

      login(loginData.patient, loginData.token);

      toast.success("Login Successful");

      if (loginData.mustChangePassword) {
        navigate("/patient/change-password");
        return;
      }

      navigate("/patient/dashboard");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white py-3.5 text-sm text-slate-800 outline-none transition
    placeholder:text-slate-400
    ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50"
        : "border-slate-200 hover:border-teal-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
    }`;

  const errorClass =
    "mt-1.5 text-xs font-medium text-red-500";

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-5xl">

        {/* Back to website */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-2">

          {/* Left information panel */}
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-800 p-10 text-white lg:flex lg:flex-col lg:justify-between">

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[40px] border-white/5" />
            <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border-[40px] border-white/5" />

            <div className="relative z-10">

              {/* Brand */}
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

              {/* Welcome text */}
              <div className="mt-24">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                  <ShieldCheck size={14} />
                  Secure Patient Portal
                </span>

                <h1 className="mt-6 text-4xl font-extrabold leading-tight">
                  Welcome Back!
                </h1>

                <p className="mt-5 max-w-sm text-sm leading-7 text-teal-50/90">
                  Sign in to your Minavi Health Care account and
                  stay connected with your healthcare journey.
                </p>
              </div>

              {/* Features */}
              <div className="mt-14 space-y-6">

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <CalendarCheck size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold">
                      Manage Appointments
                    </p>
                    <p className="mt-1 text-xs text-teal-100">
                      Book and track your appointments.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <ClipboardList size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold">
                      Access Your Records
                    </p>
                    <p className="mt-1 text-xs text-teal-100">
                      View prescriptions and consultations.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
                    <p className="text-sm font-bold">
                      Patient Account Security
                    </p>
                    <p className="mt-1 text-xs text-teal-100">
                      Access your personal patient portal.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="relative z-10 border-t border-white/15 pt-5">
              <p className="text-xs text-teal-100">
                Your health matters. We are here to support you.
              </p>
            </div>
          </div>

          {/* Login form */}
          <div className="flex min-w-0 flex-col justify-center">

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

            <div className="px-5 py-9 sm:px-10 sm:py-12">

              {/* Heading */}
              <div className="mb-9">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <UserRound size={27} />
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Patient Login
                </span>

                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
                  Sign In to Your Account
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Enter your Patient ID and password to access your
                  healthcare dashboard.
                </p>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
              >

                {/* Patient ID */}
                <div>
                  <label
                    htmlFor="patientId"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Patient ID
                  </label>

                  <div className="relative">
                    <UserRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="patientId"
                      type="text"
                      autoComplete="username"
                      placeholder="e.g. 001-25-07-26"
                      {...register("patientId", {
                        required: "Patient ID is required",
                      })}
                      className={`${inputClass(
                        !!errors.patientId
                      )} pl-12 pr-4`}
                    />
                  </div>

                  {errors.patientId && (
                    <p className={errorClass}>
                      {errors.patientId.message}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="block text-sm font-semibold text-slate-700"
                    >
                      Password
                    </label>
                  </div>

                  <div className="relative">
                    <Lock
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      {...register("password", {
                        required: "Password is required",
                      })}
                      className={`${inputClass(
                        !!errors.password
                      )} pl-12 pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-700"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>
                  </div>

                  {errors.password && (
                    <p className={errorClass}>
                      {errors.password.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Signing In...
                    </>
                  ) : (
                    <>
                      Sign In to Patient Portal
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>

              </form>

              {/* Security note */}
              <div className="mt-7 flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/60 p-4">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-teal-700"
                />

                <p className="text-xs leading-5 text-slate-600">
                  Your patient account is protected. Never share
                  your Patient ID or password with anyone.
                </p>
              </div>

              {/* Register */}
              <div className="mt-8 border-t border-slate-100 pt-6 text-center">
                <p className="text-sm text-slate-500">
                  Don't have a patient account?
                </p>

                <Link
                  to="/patient/register"
                  className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200 px-5 py-3 text-sm font-bold text-teal-700 transition hover:border-teal-700 hover:bg-teal-50"
                >
                  Create Patient Account
                  <ArrowRight size={16} />
                </Link>
              </div>

            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Minavi Health Care. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default PatientLogin;