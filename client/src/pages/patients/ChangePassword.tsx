import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  HeartPulse,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  RefreshCcw,
} from "lucide-react";

import api from "../../api/axios";

interface ChangePasswordForm {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePassword = () => {
  const navigate = useNavigate();

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordForm>();

  const newPassword = watch("newPassword") || "";

  const passwordChecks = [
    {
      label: "At least 6 characters",
      passed: newPassword.length >= 6,
    },
    {
      label: "Contains an uppercase letter",
      passed: /[A-Z]/.test(newPassword),
    },
    {
      label: "Contains a number",
      passed: /\d/.test(newPassword),
    },
  ];

  const onSubmit = async (data: ChangePasswordForm) => {
    try {
      await api.patch("/patient-auth/change-password", {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword,
      });

      toast.success("Password Changed Successfully");

      navigate("/patient/dashboard");
    } catch (err: any) {
      toast.error(
        err.response?.data?.message ||
          "Unable to change password"
      );
    }
  };

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white py-3.5 pl-11 pr-12 text-sm text-slate-800 outline-none transition
    placeholder:text-slate-400
    ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-50"
        : "border-slate-200 hover:border-teal-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
    }`;

  const errorClass =
    "mt-1.5 text-xs font-medium text-red-500";

  const renderPasswordField = (
    label: string,
    fieldName: "oldPassword" | "newPassword" | "confirmPassword",
    visible: boolean,
    toggleVisibility: () => void,
    placeholder: string,
    autoComplete: string,
    validation: Record<string, any>
  ) => (
    <div>
      <label
        htmlFor={fieldName}
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        {label} <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        <Lock
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          id={fieldName}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          placeholder={placeholder}
          {...register(fieldName, validation)}
          className={inputClass(!!errors[fieldName])}
        />

        <button
          type="button"
          onClick={toggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-teal-700"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {errors[fieldName] && (
        <p className={errorClass}>
          {errors[fieldName]?.message}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-3 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* Back navigation */}
        <div className="mb-6">
          <Link
            to="/patient/dashboard"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-teal-700"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>

        <div className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Information panel */}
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
                  Account Security
                </span>

                <h1 className="mt-6 text-4xl font-extrabold leading-tight">
                  Protect Your Account.
                </h1>

                <p className="mt-5 max-w-sm text-sm leading-7 text-teal-50/90">
                  Keep your patient account secure by regularly
                  updating your password and protecting your login
                  credentials.
                </p>
              </div>

              <div className="mt-12 space-y-5">
                {[
                  "Use a password that is difficult to guess",
                  "Never share your login credentials",
                  "Keep your account information secure",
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
                Your privacy and account security matter to us.
              </p>
            </div>
          </aside>

          {/* Password form */}
          <div className="min-w-0">

            {/* Mobile brand */}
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

            <div className="px-5 py-7 sm:px-9 sm:py-10">

              {/* Heading */}
              <div className="mb-8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <KeyRound size={27} />
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  Security Settings
                </span>

                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Change Password
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Update your password to keep your patient account
                  safe and secure.
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
              >

                {/* Current password */}
                {renderPasswordField(
                  "Current Password",
                  "oldPassword",
                  showOldPassword,
                  () => setShowOldPassword(!showOldPassword),
                  "Enter your current password",
                  "current-password",
                  {
                    required: "Current password is required",
                  }
                )}

                {/* New password */}
                {renderPasswordField(
                  "New Password",
                  "newPassword",
                  showNewPassword,
                  () => setShowNewPassword(!showNewPassword),
                  "Enter your new password",
                  "new-password",
                  {
                    required: "New password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters",
                    },
                    validate: (value: string) =>
                      value !== watch("oldPassword") ||
                      "New password must be different from current password",
                  }
                )}

                {/* Password checklist */}
                {newPassword && (
                  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <p className="mb-3 text-xs font-bold text-slate-600">
                      Password requirements
                    </p>

                    <div className="space-y-2">
                      {passwordChecks.map((check) => (
                        <div
                          key={check.label}
                          className="flex items-center gap-2"
                        >
                          <CheckCircle2
                            size={15}
                            className={
                              check.passed
                                ? "text-teal-600"
                                : "text-slate-300"
                            }
                          />

                          <span
                            className={`text-xs ${
                              check.passed
                                ? "font-semibold text-teal-700"
                                : "text-slate-400"
                            }`}
                          >
                            {check.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Confirm password */}
                {renderPasswordField(
                  "Confirm New Password",
                  "confirmPassword",
                  showConfirmPassword,
                  () =>
                    setShowConfirmPassword(!showConfirmPassword),
                  "Re-enter your new password",
                  "new-password",
                  {
                    required: "Confirm your password",
                    validate: (value: string) =>
                      value === newPassword ||
                      "Passwords do not match",
                  }
                )}

                {/* Security note */}
                <div className="flex items-start gap-3 rounded-xl border border-teal-100 bg-teal-50/60 p-4">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-teal-700"
                  />

                  <p className="text-xs leading-5 text-slate-600">
                    Choose a password that you do not use on other
                    websites. Keep your login details private.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-700/20 transition hover:-translate-y-0.5 hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Saving...
                      </>
                    ) : (
                      <>
                        Change Password
                        <ArrowRight size={17} />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => reset()}
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-600 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 disabled:opacity-50"
                  >
                    <RefreshCcw size={16} />
                    Reset
                  </button>
                </div>

              </form>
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

export default ChangePassword;