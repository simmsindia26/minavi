
import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import {
    Edit,
    Save,
    X,
    UserRound,
    Phone,
    Mail,
    MapPin,
    BriefcaseMedical,
    GraduationCap,
    Award,
    Languages,
    Building2,
    CalendarDays,
    IndianRupee,
    FileText,
    ShieldCheck,
    RefreshCw,
    ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Doctor {
    firstName: string;
    lastName: string;
    doctorId: string;
    mobile: string;
    email: string;
    gender: string;
    qualification: string;
    department: string;
    specialization: string;
    experience: number | string;
    consultationFee: number | string;
    registrationNumber: string;
    languages: string[];
    biography: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    [key: string]: any;
}

const DoctorProfile = () => {
    const navigate = useNavigate();

    const [doctor, setDoctor] = useState<Doctor | null>(null);
    const [originalDoctor, setOriginalDoctor] = useState<Doctor | null>(null);
    const [editing, setEditing] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            setLoading(true);

            const res = await api.get("/doctor/profile");
            const data = res.data.data;

            const profile: Doctor = {
                ...data,
                languages: data.languages || [],
            };

            setDoctor(profile);
            setOriginalDoctor(profile);
        } catch {
            toast.error("Unable to load profile");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;

        setDoctor((prev) =>
            prev ? { ...prev, [name]: value } : prev
        );
    };

    const handleLanguages = (value: string) => {
        setDoctor((prev) =>
            prev
                ? {
                    ...prev,
                    languages: value
                        .split(",")
                        .map((item) => item.trim())
                        .filter(Boolean),
                }
                : prev
        );
    };

    const save = async () => {
        if (!doctor) return;

        if (!doctor.firstName?.trim() || !doctor.lastName?.trim()) {
            toast.error("First name and last name are required");
            return;
        }

        if (!doctor.mobile?.trim()) {
            toast.error("Mobile number is required");
            return;
        }

        try {
            setSaving(true);

            const res = await api.put("/doctor/profile", doctor);

            const updated: Doctor = {
                ...res.data.data,
                languages: res.data.data.languages || [],
            };

            setDoctor(updated);
            setOriginalDoctor(updated);
            setEditing(false);

            toast.success("Profile updated successfully");
        } catch {
            toast.error("Unable to update profile");
        } finally {
            setSaving(false);
        }
    };

    const cancelEdit = () => {
        setDoctor(originalDoctor);
        setEditing(false);
    };

    if (loading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto" />
                    <p className="text-sm text-slate-500 mt-4">
                        Loading doctor profile...
                    </p>
                </div>
            </div>
        );
    }

    if (!doctor) {
        return (
            <div className="max-w-3xl mx-auto mt-12 bg-white border border-slate-200 rounded-2xl p-8 text-center">
                <UserRound size={35} className="mx-auto text-slate-300" />
                <h2 className="text-lg font-bold text-slate-800 mt-4">
                    Profile unavailable
                </h2>
                <p className="text-sm text-slate-500 mt-2">
                    Unable to retrieve your doctor profile.
                </p>
                <button
                    onClick={loadProfile}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-7 pb-10">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                    <button
                        onClick={() => navigate(-1)}
                        className="mt-1 p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                    >
                        <ArrowLeft size={19} />
                    </button>

                    <div>
                        <div className="flex items-center gap-2 text-blue-600 text-sm font-semibold mb-1">
                            <UserRound size={16} />
                            Doctor Workspace
                        </div>

                        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
                            My Profile
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Manage your personal and professional information.
                        </p>
                    </div>
                </div>

                {editing ? (
                    <div className="flex gap-3">
                        <button
                            onClick={cancelEdit}
                            disabled={saving}
                            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold text-sm hover:bg-slate-50 disabled:opacity-60"
                        >
                            <X size={17} />
                            Cancel
                        </button>

                        <button
                            onClick={save}
                            disabled={saving}
                            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 disabled:opacity-60"
                        >
                            {saving ? (
                                <RefreshCw size={17} className="animate-spin" />
                            ) : (
                                <Save size={17} />
                            )}
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => setEditing(true)}
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-600/20"
                    >
                        <Edit size={17} />
                        Edit Profile
                    </button>
                )}
            </div>

            {/* Profile banner */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 md:p-8 text-white shadow-lg shadow-blue-600/10">
                <div className="absolute -right-10 -top-16 w-64 h-64 rounded-full border-[35px] border-white/5" />
                <div className="absolute right-36 -bottom-24 w-52 h-52 rounded-full bg-white/5" />

                <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                        <UserRound size={38} />
                    </div>

                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-2xl md:text-3xl font-bold">
                                Dr. {doctor.firstName} {doctor.lastName}
                            </h2>

                            <span className="flex items-center gap-1 text-xs font-semibold bg-white/15 border border-white/20 px-2.5 py-1 rounded-full">
                                <ShieldCheck size={13} />
                                Doctor
                            </span>
                        </div>

                        <p className="text-blue-100 text-sm mt-2">
                            {doctor.specialization || "Medical Professional"}
                        </p>

                        <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4 text-xs text-blue-100">
                            <span className="flex items-center gap-1.5">
                                <Building2 size={14} />
                                {doctor.department || "Department not specified"}
                            </span>

                            <span className="flex items-center gap-1.5">
                                <Award size={14} />
                                ID: {doctor.doctorId || "N/A"}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Personal details */}
            <Section
                title="Personal Information"
                subtitle="Your basic contact and identity details."
                icon={<UserRound size={19} />}
                editing={editing}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field
                        label="First Name"
                        name="firstName"
                        value={doctor.firstName}
                        icon={<UserRound size={16} />}
                        editing={editing}
                        onChange={handleChange}
                    />

                    <Field
                        label="Last Name"
                        name="lastName"
                        value={doctor.lastName}
                        icon={<UserRound size={16} />}
                        editing={editing}
                        onChange={handleChange}
                    />

                    <Field
                        label="Mobile Number"
                        name="mobile"
                        value={doctor.mobile}
                        icon={<Phone size={16} />}
                        editing={editing}
                        onChange={handleChange}
                        type="tel"
                    />

                    <Field
                        label="Email Address"
                        name="email"
                        value={doctor.email}
                        icon={<Mail size={16} />}
                        editing={editing}
                        onChange={handleChange}
                        type="email"
                    />

                    <Field
                        label="Gender"
                        name="gender"
                        value={doctor.gender}
                        icon={<UserRound size={16} />}
                        editing={false}
                    />

                    <Field
                        label="Doctor ID"
                        name="doctorId"
                        value={doctor.doctorId}
                        icon={<ShieldCheck size={16} />}
                        editing={false}
                    />
                </div>
            </Section>

            {/* Professional details */}
            <Section
                title="Professional Information"
                subtitle="Your qualifications and medical practice details."
                icon={<BriefcaseMedical size={19} />}
                editing={editing}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Field
                        label="Qualification"
                        name="qualification"
                        value={doctor.qualification}
                        icon={<GraduationCap size={16} />}
                        editing={editing}
                        onChange={handleChange}
                    />

                    <Field
                        label="Department"
                        name="department"
                        value={doctor.department}
                        icon={<Building2 size={16} />}
                        editing={false}
                    />

                    <Field
                        label="Specialization"
                        name="specialization"
                        value={doctor.specialization}
                        icon={<BriefcaseMedical size={16} />}
                        editing={false}
                    />

                    <Field
                        label="Years of Experience"
                        name="experience"
                        value={doctor.experience}
                        icon={<CalendarDays size={16} />}
                        editing={editing}
                        onChange={handleChange}
                        type="number"
                    />

                    <Field
                        label="Consultation Fee"
                        name="consultationFee"
                        value={doctor.consultationFee}
                        icon={<IndianRupee size={16} />}
                        editing={editing}
                        onChange={handleChange}
                        type="number"
                    />

                    <Field
                        label="Medical Registration Number"
                        name="registrationNumber"
                        value={doctor.registrationNumber}
                        icon={<ShieldCheck size={16} />}
                        editing={false}
                    />

                    <div className="md:col-span-2">
                        <Field
                            label="Languages Spoken"
                            name="languages"
                            value={(doctor.languages || []).join(", ")}
                            icon={<Languages size={16} />}
                            editing={editing}
                            onChange={(e) =>
                                handleLanguages(e.target.value)
                            }
                            placeholder="English, Hindi, Odia"
                        />

                        <p className="text-xs text-slate-400 mt-2">
                            Separate multiple languages using commas.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Biography */}
            <Section
                title="Professional Biography"
                subtitle="Tell patients about your experience and approach."
                icon={<FileText size={19} />}
                editing={editing}
            >
                <textarea
                    name="biography"
                    rows={5}
                    value={doctor.biography || ""}
                    disabled={!editing}
                    onChange={handleChange}
                    placeholder="Write your professional biography..."
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-700 outline-none resize-y transition ${
                        editing
                            ? "bg-white border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            : "bg-slate-50 border-slate-100"
                    }`}
                />
            </Section>

            {/* Address */}
            <Section
                title="Address Information"
                subtitle="Your registered residential or practice address."
                icon={<MapPin size={19} />}
                editing={editing}
            >
                <div className="space-y-5">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 mb-2">
                            Full Address
                        </label>

                        <textarea
                            name="address"
                            rows={3}
                            value={doctor.address || ""}
                            disabled={!editing}
                            onChange={handleChange}
                            placeholder="Enter your complete address"
                            className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-700 outline-none resize-y transition ${
                                editing
                                    ? "bg-white border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    : "bg-slate-50 border-slate-100"
                            }`}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <Field
                            label="City"
                            name="city"
                            value={doctor.city}
                            icon={<Building2 size={16} />}
                            editing={editing}
                            onChange={handleChange}
                        />

                        <Field
                            label="State"
                            name="state"
                            value={doctor.state}
                            icon={<MapPin size={16} />}
                            editing={editing}
                            onChange={handleChange}
                        />

                        <Field
                            label="PIN Code"
                            name="pincode"
                            value={doctor.pincode}
                            icon={<MapPin size={16} />}
                            editing={editing}
                            onChange={handleChange}
                            type="text"
                        />
                    </div>
                </div>
            </Section>

            {/* Bottom save */}
            {editing && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-blue-50 border border-blue-100 rounded-2xl p-5">
                    <div>
                        <h3 className="text-sm font-bold text-slate-800">
                            You are editing your profile
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                            Save your changes to update your information.
                        </p>
                    </div>

                    <div className="flex gap-3 w-full sm:w-auto">
                        <button
                            onClick={cancelEdit}
                            disabled={saving}
                            className="flex-1 sm:flex-none px-5 py-3 rounded-xl bg-white border border-slate-200 text-slate-600 font-semibold text-sm"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={save}
                            disabled={saving}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm disabled:opacity-60"
                        >
                            <Save size={17} />
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
};

interface SectionProps {
    title: string;
    subtitle: string;
    icon: React.ReactNode;
    editing: boolean;
    children: React.ReactNode;
}

const Section = ({
    title,
    subtitle,
    icon,
    editing,
    children,
}: SectionProps) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between gap-3 p-5 md:p-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    {icon}
                </div>

                <div>
                    <h2 className="text-base md:text-lg font-bold text-slate-800">
                        {title}
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                        {subtitle}
                    </p>
                </div>
            </div>

            {editing && (
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full shrink-0">
                    Editing
                </span>
            )}
        </div>

        <div className="p-5 md:p-6">
            {children}
        </div>
    </div>
);

interface FieldProps {
    label: string;
    name: string;
    value: string | number | undefined;
    icon?: React.ReactNode;
    editing: boolean;
    onChange?: (
        e: ChangeEvent<HTMLInputElement>
    ) => void;
    type?: string;
    placeholder?: string;
}

const Field = ({
    label,
    name,
    value,
    icon,
    editing,
    onChange,
    type = "text",
    placeholder,
}: FieldProps) => (
    <div>
        <label className="block text-xs font-semibold text-slate-500 mb-2">
            {label}
        </label>

        <div className="relative">
            {icon && (
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                    {icon}
                </span>
            )}

            <input
                name={name}
                type={type}
                value={value ?? ""}
                disabled={!editing}
                onChange={onChange}
                placeholder={placeholder || `Enter ${label.toLowerCase()}`}
                className={`w-full rounded-xl border py-3 text-sm text-slate-700 outline-none transition ${
                    icon ? "pl-10 pr-4" : "px-4"
                } ${
                    editing
                        ? "bg-white border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        : "bg-slate-50 border-slate-100 text-slate-600"
                }`}
            />
        </div>
    </div>
);

export default DoctorProfile;
