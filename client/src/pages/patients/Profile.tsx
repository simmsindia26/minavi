import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  MapPin,
  HeartPulse,
  ShieldCheck,
  BriefcaseBusiness,
  Droplet,
  Contact,
  Edit,
  Save,
  X,
  RefreshCw,
  ClipboardList,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Patient {
  patientId: string;
  firstName: string;
  lastName: string;
  gender: string;
  age: number;
  dob: string;
  mobile: string;
  email: string;
  bloodGroup: string;
  occupation: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  allergies: string[];
  medicalHistory: string[];
  currentMedications: string[];
}

const Profile = () => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [originalPatient, setOriginalPatient] = useState<Patient | null>(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  /* ==========================================
     LOAD PROFILE
  ========================================== */

  const loadProfile = async () => {
    setLoading(true);

    try {
      const res = await api.get("/patient/profile");

      setPatient(res.data.data);
      setOriginalPatient(res.data.data);
    } catch (error: any) {
      console.error("Profile loading error:", error);

      toast.error(
        error.response?.data?.message || "Unable to load profile"
      );
    } finally {
      setLoading(false);
    }
  };

  /* ==========================================
     HANDLE INPUT CHANGES
  ========================================== */

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!patient) return;

    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  /* ==========================================
     SAVE PROFILE
  ========================================== */

  const saveProfile = async () => {
    if (!patient) return;

    setSaving(true);

    try {
      const res = await api.put("/patient/profile", patient);

      setPatient(res.data.data);
      setOriginalPatient(res.data.data);
      setEditing(false);

      toast.success("Profile Updated");
    } catch (error: any) {
      console.error("Profile update error:", error);

      toast.error(
        error.response?.data?.message || "Unable to update profile"
      );
    } finally {
      setSaving(false);
    }
  };

  /* ==========================================
     CANCEL EDITING
  ========================================== */

  const cancelEditing = () => {
    if (originalPatient) {
      setPatient(originalPatient);
    }

    setEditing(false);
  };

  /* ==========================================
     LOADING STATE
  ========================================== */

  if (loading) {
    return (
      <div className="min-h-[65vh] bg-[#f4f9f9] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-5">
          <div className="h-36 animate-pulse rounded-2xl bg-white" />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-64 animate-pulse rounded-2xl bg-white"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================
     ERROR STATE
  ========================================== */

  if (!patient) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#f4f9f9] px-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertCircle size={27} />
          </div>

          <h2 className="mt-4 text-lg font-bold text-slate-900">
            Unable to Load Profile
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            We couldn't retrieve your patient information.
          </p>

          <button
            type="button"
            onClick={loadProfile}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================
     SHARED INPUT STYLES
  ========================================== */

  const inputClass = (disabled = false) =>
    `w-full rounded-xl border px-4 py-3 text-sm outline-none transition
    ${
      disabled
        ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-500"
        : "border-slate-200 bg-white text-slate-800 placeholder:text-slate-400 hover:border-teal-300 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
    }`;

  const labelClass =
    "mb-2 block text-xs font-bold uppercase tracking-wide text-slate-500";

  /* ==========================================
     FIELD COMPONENT
  ========================================== */

  const field = (
    label: string,
    name: keyof Patient,
    value: string | number | undefined,
    options?: {
      disabled?: boolean;
      type?: string;
      placeholder?: string;
    }
  ) => (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={options?.type || "text"}
        value={value ?? ""}
        onChange={handleChange}
        disabled={!editing || options?.disabled}
        placeholder={options?.placeholder || `Enter ${label.toLowerCase()}`}
        className={inputClass(!editing || options?.disabled)}
      />
    </div>
  );

  /* ==========================================
     SECTION HEADING
  ========================================== */

  const sectionHeading = (
    icon: React.ReactNode,
    title: string,
    description: string
  ) => (
    <div className="mb-6 flex items-start gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
        {icon}
      </div>

      <div>
        <h2 className="font-bold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>
    </div>
  );

  /* ==========================================
     MAIN UI
  ========================================== */

  return (
    <div className="min-h-screen bg-[#f4f9f9] px-3 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* ======================================
            PROFILE HEADER
        ====================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          <div className="h-2 bg-gradient-to-r from-teal-700 via-teal-500 to-cyan-500" />

          <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">

            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 sm:h-20 sm:w-20">
                <UserRound size={36} />
              </div>

              <div className="min-w-0">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    Patient Profile
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                    <CheckCircle2 size={12} />
                    Registered Patient
                  </span>
                </div>

                <h1 className="truncate text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {patient.firstName} {patient.lastName}
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Patient ID:{" "}
                  <span className="font-bold text-teal-700">
                    {patient.patientId}
                  </span>
                </p>
              </div>
            </div>

            {/* Edit / Save / Cancel */}
            <div className="flex flex-wrap gap-2">
              {editing ? (
                <>
                  <button
                    type="button"
                    onClick={saveProfile}
                    disabled={saving}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-teal-700/20 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                  >
                    {saving ? (
                      <RefreshCw size={17} className="animate-spin" />
                    ) : (
                      <Save size={17} />
                    )}
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={cancelEditing}
                    disabled={saving}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50 sm:flex-none"
                  >
                    <X size={17} />
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white shadow-md shadow-teal-700/20 transition hover:bg-teal-800 sm:w-auto"
                >
                  <Edit size={17} />
                  Edit Profile
                </button>
              )}
            </div>
          </div>

          {editing && (
            <div className="border-t border-teal-100 bg-teal-50/60 px-5 py-3 sm:px-7">
              <p className="flex items-center gap-2 text-xs font-medium text-teal-800">
                <Edit size={14} />
                Editing mode is active. Update your information and save your changes.
              </p>
            </div>
          )}
        </div>

        {/* ======================================
            PERSONAL INFORMATION
        ====================================== */}

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          {sectionHeading(
            <UserRound size={21} />,
            "Personal Information",
            "Your basic identity and personal details."
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {field(
              "First Name",
              "firstName",
              patient.firstName
            )}

            {field(
              "Last Name",
              "lastName",
              patient.lastName
            )}

            {field(
              "Mobile Number",
              "mobile",
              patient.mobile,
              { disabled: true }
            )}

            {field(
              "Email Address",
              "email",
              patient.email,
              { type: "email" }
            )}

            {field(
              "Gender",
              "gender",
              patient.gender,
              { disabled: true }
            )}

            {field(
              "Age",
              "age",
              patient.age,
              { disabled: true, type: "number" }
            )}

            {field(
              "Date of Birth",
              "dob",
              patient.dob ? patient.dob.substring(0, 10) : "",
              { disabled: true, type: "date" }
            )}

            {field(
              "Blood Group",
              "bloodGroup",
              patient.bloodGroup,
              { placeholder: "e.g. O+" }
            )}

            {field(
              "Occupation",
              "occupation",
              patient.occupation
            )}
          </div>

          <div className="mt-5 flex items-start gap-2 rounded-xl bg-slate-50 p-3">
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0 text-teal-600"
            />

            <p className="text-xs leading-5 text-slate-500">
              Mobile number, gender, age and date of birth are
              read-only in this profile.
            </p>
          </div>
        </section>

        {/* ======================================
            ADDRESS
        ====================================== */}

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          {sectionHeading(
            <MapPin size={21} />,
            "Address Information",
            "Your residential address and location details."
          )}

          <div className="space-y-5">
            <div>
              <label htmlFor="address" className={labelClass}>
                Full Address
              </label>

              <textarea
                id="address"
                name="address"
                value={patient.address || ""}
                onChange={handleChange}
                disabled={!editing}
                rows={4}
                placeholder="Enter your complete address"
                className={`${inputClass(!editing)} resize-none`}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {field("City", "city", patient.city)}
              {field("State", "state", patient.state)}
              {field("Pincode", "pincode", patient.pincode)}
            </div>
          </div>
        </section>

        {/* ======================================
            EMERGENCY CONTACT
        ====================================== */}

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          {sectionHeading(
            <Contact size={21} />,
            "Emergency Contact",
            "Details of someone who can be contacted in an emergency."
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {field(
              "Contact Person Name",
              "emergencyContactName",
              patient.emergencyContactName
            )}

            {field(
              "Emergency Contact Number",
              "emergencyContactNumber",
              patient.emergencyContactNumber,
              { type: "tel" }
            )}
          </div>
        </section>

        {/* ======================================
            MEDICAL INFORMATION
        ====================================== */}

        <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
          {sectionHeading(
            <HeartPulse size={21} />,
            "Medical Information",
            "Your recorded allergies, medical history and medications."
          )}

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

            {[
              {
                title: "Allergies",
                items: patient.allergies,
                icon: <AlertCircle size={17} />,
              },
              {
                title: "Medical History",
                items: patient.medicalHistory,
                icon: <ClipboardList size={17} />,
              },
              {
                title: "Current Medications",
                items: patient.currentMedications,
                icon: <Droplet size={17} />,
              },
            ].map((section) => (
              <div
                key={section.title}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
              >
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-700">
                  <span className="text-teal-700">
                    {section.icon}
                  </span>
                  {section.title}
                </h3>

                {section.items?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {section.items.map((item, index) => (
                      <span
                        key={`${item}-${index}`}
                        className="rounded-lg border border-teal-100 bg-white px-3 py-2 text-xs font-medium text-teal-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-xs text-slate-400">
                    No information recorded.
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ======================================
            BOTTOM ACTION
        ====================================== */}

        {editing && (
          <div className="sticky bottom-3 z-10 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500">
              Remember to save your changes before leaving this page.
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={cancelEditing}
                disabled={saving}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:flex-none"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={saveProfile}
                disabled={saving}
                className="flex-1 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-teal-800 disabled:opacity-60 sm:flex-none"
              >
                {saving ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Profile;