import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toPng } from "html-to-image";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  Download,
  ShieldCheck,
  HeartPulse,
  UserRound,
  Smartphone,
  Copy,
  ArrowRight,
  Clock3,
  LoaderCircle,
} from "lucide-react";

interface Patient {
  firstName?: string;
  lastName?: string;
  mobile?: string;
}

interface RegisterSuccessState {
  patient?: Patient;
  patientId?: string;
  password?: string;
}

const RegisterSuccess = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const registration = state as RegisterSuccessState | null;

  const cardRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const [countdown, setCountdown] = useState(5);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const patient = registration?.patient;
  const patientId = registration?.patientId;
  const password = registration?.password;

  // Redirect if registration details are unavailable.
  useEffect(() => {
    if (!registration?.patient || !registration?.patientId) {
      navigate("/patient/dashboard", { replace: true });
    }
  }, [registration, navigate]);

  const downloadCard = async (): Promise<boolean> => {
    if (!cardRef.current) {
      toast.error("Credential card is not ready");
      return false;
    }

    try {
      setDownloading(true);

      const image = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: "#ffffff",
      });

      const link = document.createElement("a");
      link.download = `Minavi-Patient-${patientId || "Credentials"}.png`;
      link.href = image;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloaded(true);
      toast.success("Login details downloaded successfully");

      return true;
    } catch (error) {
      console.error("Card download failed:", error);
      toast.error("Unable to download credential card");
      return false;
    } finally {
      setDownloading(false);
    }
  };

  // Automatic countdown and download.
  useEffect(() => {
    if (!patient || !patientId || startedRef.current) return;

    startedRef.current = true;

    let remaining = 5;

    const interval = window.setInterval(() => {
      remaining -= 1;
      setCountdown(Math.max(remaining, 0));

      if (remaining <= 0) {
        window.clearInterval(interval);
      }
    }, 1000);

    const timer = window.setTimeout(async () => {
      await downloadCard();

      window.setTimeout(() => {
        navigate("/patient/dashboard", { replace: true });
      }, 1200);
    }, 5000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
    // Run once after registration details become available.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patient, patientId]);

  const copyCredentials = async () => {
    if (!patientId || !password) return;

    try {
      await navigator.clipboard.writeText(
        `Patient ID: ${patientId}\nPassword: ${password}`
      );
      toast.success("Credentials copied");
    } catch {
      toast.error("Unable to copy credentials");
    }
  };

  if (!patient || !patientId) return null;

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-5xl">

        {/* Success heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-100">
            <CheckCircle2 className="h-12 w-12 text-teal-700" />
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-1.5 text-sm font-semibold text-teal-700">
            <span className="h-2 w-2 rounded-full bg-teal-500" />
            Registration Completed
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Welcome to Minavi!
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            Your patient account has been created successfully. Your login
            credentials are ready.
          </p>
        </div>

        {/* Download notification */}
        <div className="mx-auto mb-8 max-w-2xl rounded-2xl border border-teal-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50">
              {downloading ? (
                <LoaderCircle className="h-6 w-6 animate-spin text-teal-700" />
              ) : downloaded ? (
                <CheckCircle2 className="h-6 w-6 text-teal-700" />
              ) : (
                <Download className="h-6 w-6 text-teal-700" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-900">
                {downloading
                  ? "Preparing your credential card..."
                  : downloaded
                    ? "Your credential card is downloaded"
                    : "Your login card will download automatically"}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {downloaded
                  ? "Keep your credentials somewhere safe."
                  : downloading
                    ? "Please wait a moment."
                    : `Automatic download starts in ${countdown} seconds.`}
              </p>
            </div>

            <button
              type="button"
              onClick={downloadCard}
              disabled={downloading}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {downloading ? (
                <LoaderCircle className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Download Now
            </button>
          </div>

          {!downloaded && !downloading && (
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-1000"
                style={{ width: `${((5 - countdown) / 5) * 100}%` }}
              />
            </div>
          )}
        </div>

        {/* Credential card */}
        <div className="mx-auto max-w-xl">
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="text-sm font-semibold text-slate-700">
              Your Patient Credential Card
            </p>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
              MINAVI HEALTH CARE
            </span>
          </div>

          <div
            ref={cardRef}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
          >
            {/* Card header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-700 p-6 text-white sm:p-8">
              <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
              <div className="absolute -bottom-20 right-24 h-40 w-40 rounded-full bg-cyan-400/10" />

              <div className="relative flex items-center justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-teal-800">
                      <HeartPulse className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.2em] text-teal-100">
                      MINAVI
                    </span>
                  </div>

                  <p className="text-xs font-medium tracking-widest text-teal-100">
                    WELCOME TO
                  </p>

                  <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                    MINAVI HEALTH CARE
                  </h2>

                  <p className="mt-2 text-sm text-teal-100">
                    Patient Portal Access Card
                  </p>
                </div>

                <div className="hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
                  <HeartPulse className="h-9 w-9 text-white" />
                </div>
              </div>
            </div>

            {/* Card details */}
            <div className="p-6 sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50 text-teal-700">
                  <UserRound className="h-6 w-6" />
                </div>

                <div className="min-w-0">
                  <p className="text-[11px] font-bold tracking-widest text-slate-400">
                    PATIENT NAME
                  </p>
                  <h3 className="mt-1 break-words text-xl font-bold text-slate-900">
                    {patient.firstName} {patient.lastName}
                  </h3>
                </div>
              </div>

              {/* Patient ID */}
              <div className="rounded-2xl border border-teal-100 bg-teal-50 p-5">
                <p className="text-xs font-bold tracking-widest text-teal-700">
                  PATIENT ID
                </p>
                <p className="mt-2 break-all text-3xl font-extrabold tracking-wider text-teal-900">
                  {patientId}
                </p>
              </div>

              {/* Password */}
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold tracking-widest text-slate-500">
                  LOGIN PASSWORD
                </p>
                <p className="mt-2 break-all text-2xl font-bold tracking-wide text-slate-900">
                  {password || "Not provided"}
                </p>
              </div>

              {/* Additional details */}
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-slate-100 p-2">
                    <Smartphone className="h-5 w-5 text-slate-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Mobile Number</p>
                    <p className="mt-1 break-all font-semibold text-slate-800">
                      {patient.mobile || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-teal-50 p-2">
                    <CheckCircle2 className="h-5 w-5 text-teal-700" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Account Status</p>
                    <p className="mt-1 font-semibold text-teal-700">
                      Active
                    </p>
                  </div>
                </div>
              </div>

              {/* Security note */}
              <div className="mt-7 flex gap-3 border-t border-slate-100 pt-6">
                <ShieldCheck className="h-6 w-6 shrink-0 text-teal-700" />
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Keep your credentials secure
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Do not share your Patient ID or password with anyone.
                    Minavi Health Care will never ask you to disclose your
                    password.
                  </p>
                </div>
              </div>
            </div>

            {/* Card footer */}
            <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 text-center">
              <p className="text-xs font-medium text-slate-500">
                MINAVI HEALTH CARE · PATIENT PORTAL
              </p>
            </div>
          </div>

          {/* Copy credentials */}
          <button
            type="button"
            onClick={copyCredentials}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white px-4 py-3 text-sm font-semibold text-teal-800 transition hover:bg-teal-50"
          >
            <Copy className="h-4 w-4" />
            Copy Login Credentials
          </button>
        </div>

        {/* Redirect notice */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Clock3 className="h-4 w-4" />
            You will be redirected to your patient dashboard shortly.
          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/patient/dashboard", { replace: true })
            }
            className="mt-2 inline-flex items-center gap-2 font-semibold text-teal-700 transition hover:text-teal-900"
          >
            Continue to Dashboard
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Security reminder */}
        <p className="mx-auto mt-8 max-w-lg text-center text-xs leading-5 text-slate-400">
          For your security, save your credential card in a private location.
          If you lose access to your account, contact Minavi Health Care.
        </p>
      </div>
    </div>
  );
};

export default RegisterSuccess;