
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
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

/* ==========================================
   AGE CALCULATION
========================================== */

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
        (
            today.getMonth() === birthDate.getMonth() &&
            today.getDate() < birthDate.getDate()
        );

    if (birthdayNotReached) {
        age--;
    }

    return age >= 0 ? age : "";
};

/* ==========================================
   DATE HELPER
========================================== */

const getTodayDate = (): string => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

/* ==========================================
   PATIENT REGISTRATION
========================================== */

const Register = () => {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm<RegisterForm>();

    const password = watch("password");
    const dob = watch("dob");

    const age = calculateAge(dob || "");

    /* ==========================================
       SUBMIT REGISTRATION
    ========================================== */

    const onSubmit = async (
        data: RegisterForm
    ) => {
        if (
            data.password !==
            data.confirmPassword
        ) {
            toast.error(
                "Passwords do not match"
            );
            return;
        }

        const calculatedAge =
            calculateAge(data.dob);

        if (calculatedAge === "") {
            toast.error(
                "Please select a valid date of birth"
            );
            return;
        }

        try {
            const res = await api.post(
                "/patient-auth/register",
                {
                    firstName:
                        data.firstName.trim(),

                    lastName:
                        data.lastName.trim(),

                    gender:
                        data.gender,

                    dob:
                        data.dob,

                    age:
                        calculatedAge,

                    mobile:
                        data.mobile.trim(),

                    email:
                        data.email.trim(),

                    password:
                        data.password
                }
            );

            const loginData =
                res.data.data;

            if (!loginData?.token) {
                throw new Error(
                    "Registration response did not contain a token"
                );
            }

            localStorage.setItem(
                "patientToken",
                loginData.token
            );

            localStorage.setItem(
                "patient",
                JSON.stringify(
                    loginData.patient
                )
            );

            toast.success(
                "Patient account created successfully"
            );

            navigate(
                "/patient/register-success",
                {
                    state: {
                        ...loginData,

                        patientId:
                            loginData.credentials?.patientId,

                        password:
                            loginData.credentials?.password
                    }
                }
            );
        } catch (err: any) {
            console.error(
                "Patient registration error:",
                err
            );

            toast.error(
                err.response?.data?.message ||
                err.message ||
                "Registration failed"
            );
        }
    };

    /* ==========================================
       INPUT STYLES
    ========================================== */

    const inputClass =
        "w-full border border-gray-300 rounded-lg p-3 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition";

    const labelClass =
        "block text-sm font-medium text-gray-700";

    const errorClass =
        "text-red-500 text-sm mt-1";

    /* ==========================================
       UI
    ========================================== */

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">

                {/* Header */}

                <div className="p-6 sm:p-8 border-b border-gray-100">

                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                        Patient Registration
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Create your Minavi Health Care patient account.
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="p-6 sm:p-8 space-y-7"
                >

                    {/* ==================================
                        PERSONAL INFORMATION
                    ================================== */}

                    <section className="space-y-5">

                        <div>
                            <h2 className="text-xl font-semibold text-slate-800">
                                Personal Information
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Please provide your basic information.
                            </p>
                        </div>

                        {/* First and Last Name */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className={labelClass}>
                                    First Name *
                                </label>

                                <input
                                    type="text"
                                    autoComplete="given-name"
                                    placeholder="Enter first name"
                                    {...register("firstName", {
                                        required:
                                            "First name is required",
                                        minLength: {
                                            value: 2,
                                            message:
                                                "First name must contain at least 2 characters"
                                        }
                                    })}
                                    className={inputClass}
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
                                    className={inputClass}
                                />

                                {errors.lastName && (
                                    <p className={errorClass}>
                                        {errors.lastName.message}
                                    </p>
                                )}
                            </div>

                        </div>

                        {/* Gender */}

                        <div>
                            <label className={labelClass}>
                                Gender *
                            </label>

                            <select
                                {...register("gender", {
                                    required:
                                        "Gender is required"
                                })}
                                className={`${inputClass} bg-white`}
                            >
                                <option value="">
                                    Select Gender
                                </option>

                                <option value="Male">
                                    Male
                                </option>

                                <option value="Female">
                                    Female
                                </option>

                                <option value="Other">
                                    Other
                                </option>
                            </select>

                            {errors.gender && (
                                <p className={errorClass}>
                                    {errors.gender.message}
                                </p>
                            )}
                        </div>

                        {/* DOB and Age */}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            <div>
                                <label className={labelClass}>
                                    Date of Birth *
                                </label>

                                <input
                                    type="date"
                                    max={getTodayDate()}
                                    autoComplete="bday"
                                    {...register("dob", {
                                        required:
                                            "Date of birth is required",

                                        validate: (value) => {
                                            if (!value) {
                                                return "Date of birth is required";
                                            }

                                            return (
                                                calculateAge(value) !== "" ||
                                                "Please enter a valid date of birth"
                                            );
                                        }
                                    })}
                                    className={inputClass}
                                />

                                {errors.dob && (
                                    <p className={errorClass}>
                                        {errors.dob.message}
                                    </p>
                                )}
                            </div>

                            {/* Automatically Calculated Age */}

                            <div>
                                <label className={labelClass}>
                                    Age (Years)
                                </label>

                                <div className="relative">
                                    <input
                                        type="number"
                                        value={age === "" ? "" : age}
                                        readOnly
                                        aria-label="Calculated age in years"
                                        placeholder="Calculated automatically"
                                        className={`${inputClass} bg-gray-100 text-gray-700 pr-16 cursor-not-allowed`}
                                    />

                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 mt-1 text-sm text-gray-500">
                                        Years
                                    </span>
                                </div>

                                <p className="text-xs text-gray-500 mt-1">
                                    Automatically calculated from DOB.
                                </p>
                            </div>

                        </div>

                    </section>

                    {/* ==================================
                        CONTACT INFORMATION
                    ================================== */}

                    <section className="space-y-5">

                        <div>
                            <h2 className="text-xl font-semibold text-slate-800">
                                Contact Information
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Enter your mobile number and email address.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Mobile */}

                            <div>
                                <label className={labelClass}>
                                    Mobile Number *
                                </label>

                                <input
                                    type="tel"
                                    maxLength={10}
                                    inputMode="numeric"
                                    autoComplete="tel-national"
                                    placeholder="10-digit mobile number"
                                    {...register("mobile", {
                                        required:
                                            "Mobile number is required",

                                        pattern: {
                                            value: /^[6-9]\d{9}$/,

                                            message:
                                                "Enter a valid 10-digit Indian mobile number"
                                        }
                                    })}
                                    onInput={(event) => {
                                        event.currentTarget.value =
                                            event.currentTarget.value
                                                .replace(/\D/g, "")
                                                .slice(0, 10);
                                    }}
                                    className={inputClass}
                                />

                                {errors.mobile && (
                                    <p className={errorClass}>
                                        {errors.mobile.message}
                                    </p>
                                )}
                            </div>

                            {/* Email */}

                            <div>
                                <label className={labelClass}>
                                    Email Address

                                    <span className="text-gray-400 ml-1">
                                        (Optional)
                                    </span>
                                </label>

                                <input
                                    type="email"
                                    autoComplete="email"
                                    placeholder="example@email.com"
                                    {...register("email", {
                                        pattern: {
                                            value:
                                                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

                                            message:
                                                "Enter a valid email address"
                                        }
                                    })}
                                    className={inputClass}
                                />

                                {errors.email && (
                                    <p className={errorClass}>
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                        </div>

                    </section>

                    {/* ==================================
                        CREATE LOGIN
                    ================================== */}

                    <section className="space-y-5">

                        <div>
                            <h2 className="text-xl font-semibold text-slate-800">
                                Create Login
                            </h2>

                            <p className="text-sm text-gray-500 mt-1">
                                Create a password to access your patient portal.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Password */}

                            <div>
                                <label className={labelClass}>
                                    Password *
                                </label>

                                <input
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Minimum 6 characters"
                                    {...register("password", {
                                        required:
                                            "Password is required",

                                        minLength: {
                                            value: 6,

                                            message:
                                                "Password must be at least 6 characters"
                                        }
                                    })}
                                    className={inputClass}
                                />

                                {errors.password && (
                                    <p className={errorClass}>
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>

                            {/* Confirm Password */}

                            <div>
                                <label className={labelClass}>
                                    Confirm Password *
                                </label>

                                <input
                                    type="password"
                                    autoComplete="new-password"
                                    placeholder="Re-enter password"
                                    {...register("confirmPassword", {
                                        required:
                                            "Please confirm your password",

                                        validate: (value) =>
                                            value === password ||
                                            "Passwords do not match"
                                    })}
                                    className={inputClass}
                                />

                                {errors.confirmPassword && (
                                    <p className={errorClass}>
                                        {errors.confirmPassword.message}
                                    </p>
                                )}
                            </div>

                        </div>

                    </section>

                    {/* ==================================
                        TERMS AND CONDITIONS
                    ================================== */}

                    <div className="bg-slate-50 border border-gray-200 rounded-xl p-4">

                        <label className="flex items-start gap-3 cursor-pointer">

                            <input
                                type="checkbox"
                                required
                                className="mt-1 h-4 w-4 accent-blue-600"
                            />

                            <span className="text-sm text-gray-600">
                                I agree to the{" "}

                                <Link
                                    to="/terms"
                                    target="_blank"
                                    className="text-blue-600 font-medium hover:underline"
                                >
                                    Terms & Conditions
                                </Link>

                                {" "}and{" "}

                                <Link
                                    to="/privacy-policy"
                                    target="_blank"
                                    className="text-blue-600 font-medium hover:underline"
                                >
                                    Privacy Policy
                                </Link>

                                .
                            </span>

                        </label>

                    </div>

                    {/* ==================================
                        SUBMIT
                    ================================== */}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold text-lg transition shadow-sm"
                    >
                        {isSubmitting
                            ? "Creating Account..."
                            : "Create Patient Account"}
                    </button>

                    {/* ==================================
                        LOGIN LINK
                    ================================== */}

                    <div className="text-center pt-2">

                        <p className="text-gray-600">
                            Already have a patient account?

                            <Link
                                to="/patient/login"
                                className="text-blue-600 font-semibold ml-2 hover:underline"
                            >
                                Login
                            </Link>
                        </p>

                    </div>

                </form>

            </div>

        </div>
    );
};

export default Register;
