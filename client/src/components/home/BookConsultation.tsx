
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Clock,
    UserRound,
    Stethoscope,
    ArrowRight,
    RefreshCw,
    AlertCircle,
    CheckCircle2,
    IndianRupee,
    CalendarCheck
} from "lucide-react";

import api from "../../api/axios";

/* ==========================================
   TYPES
========================================== */

interface AvailableSlot {
    value: string;
    label: string;
}

interface Doctor {
    _id: string;
    doctorId: string;
    firstName: string;
    lastName: string;
    department: string;
    specialization: string;
    qualification?: string;
    experience?: number;
    consultationFee?: number;
    followUpFee?: number;
    availableSlots: AvailableSlot[];
}

interface AvailabilityResponse {
    success: boolean;
    message?: string;
    data: Doctor[];
}

/* ==========================================
   DATE HELPER
========================================== */

const getLocalDate = () => {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

/* ==========================================
   COMPONENT
========================================== */

const BookConsultation = () => {
    const navigate = useNavigate();

    /* ==========================================
       STATES
    ========================================== */

    const [selectedDate, setSelectedDate] = useState(getLocalDate());

    const [doctors, setDoctors] = useState<Doctor[]>([]);

    const [selectedDoctor, setSelectedDoctor] = useState("");

    const [selectedTime, setSelectedTime] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [successMessage, setSuccessMessage] = useState("");

    /* ==========================================
       SELECTED DOCTOR
    ========================================== */

    const activeDoctor = useMemo(() => {
        return doctors.find(
            doctor => doctor._id === selectedDoctor
        ) || null;
    }, [doctors, selectedDoctor]);

    /* ==========================================
       FETCH AVAILABILITY
    ========================================== */

    const fetchAvailability = async (date: string) => {
        try {
            setLoading(true);
            setError("");
            setSuccessMessage("");

            setDoctors([]);
            setSelectedDoctor("");
            setSelectedTime("");

            const response = await api.get<AvailabilityResponse>(
                "/doctors/availability",
                {
                    params: {
                        date
                    }
                }
            );

            if (!response.data.success) {
                throw new Error(
                    response.data.message ||
                    "Unable to fetch doctor availability"
                );
            }

            const doctorList = Array.isArray(response.data.data)
                ? response.data.data
                : [];

            setDoctors(doctorList);

            if (doctorList.length === 0) {
                setSuccessMessage(
                    "No doctors or appointment slots are available on this date."
                );
            }

        } catch (err: any) {
            console.error(
                "Doctor availability error:",
                err
            );

            setDoctors([]);

            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to load doctor availability. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    /* ==========================================
       LOAD AVAILABILITY ON DATE CHANGE
    ========================================== */

    useEffect(() => {
        if (selectedDate) {
            fetchAvailability(selectedDate);
        }
    }, [selectedDate]);

    /* ==========================================
       SELECT DOCTOR
    ========================================== */

    const handleDoctorChange = (doctorId: string) => {
        setSelectedDoctor(doctorId);
        setSelectedTime("");
    };

    /* ==========================================
       SELECT DATE
    ========================================== */

    const handleDateChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setSelectedDate(event.target.value);
    };

    /* ==========================================
       PROCEED TO BOOKING
    ========================================== */

    const handleContinue = () => {
        if (!selectedDoctor) {
            setError("Please select a doctor.");
            return;
        }

        if (!selectedTime) {
            setError("Please select an appointment time.");
            return;
        }

        if (!activeDoctor) {
            setError("Selected doctor is no longer available.");
            return;
        }

        const params = new URLSearchParams({
            doctor: activeDoctor._id,
            date: selectedDate,
            time: selectedTime
        });

        navigate(`/book-appointment?${params.toString()}`);
    };

    /* ==========================================
       REFRESH
    ========================================== */

    const handleRefresh = () => {
        fetchAvailability(selectedDate);
    };

    /* ==========================================
       RENDER
    ========================================== */

    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-cyan-50 py-16 sm:py-20">

            {/* Background Decorations */}

            <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-teal-200/30 blur-3xl" />

            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-200/30 blur-3xl" />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

                {/* Heading */}

                <div className="mx-auto mb-10 max-w-2xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-teal-700 shadow-sm">

                        <CalendarCheck size={15} />

                        Online Appointment Booking

                    </span>

                    <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">

                        Book Your{" "}

                        <span className="text-teal-600">
                            Consultation
                        </span>

                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">

                        Choose your preferred date, doctor and
                        available time slot to schedule your
                        consultation.

                    </p>

                </div>

                {/* Booking Card */}

                <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl shadow-teal-900/5">

                    {/* Card Header */}

                    <div className="flex flex-col justify-between gap-4 bg-gradient-to-r from-teal-700 to-cyan-700 px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8">

                        <div>

                            <div className="flex items-center gap-2">

                                <Stethoscope size={21} />

                                <span className="text-sm font-semibold">
                                    MINAVI Health Care
                                </span>

                            </div>

                            <h3 className="mt-2 text-xl font-bold">
                                Find an Available Doctor
                            </h3>

                            <p className="mt-1 text-sm text-teal-50">
                                Select your appointment preferences below.
                            </p>

                        </div>

                        <button
                            type="button"
                            onClick={handleRefresh}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50 sm:self-center"
                        >

                            <RefreshCw
                                size={16}
                                className={loading ? "animate-spin" : ""}
                            />

                            Refresh

                        </button>

                    </div>

                    <div className="space-y-8 p-5 sm:p-8">

                        {/* Date Selection */}

                        <div>

                            <label
                                htmlFor="appointment-date"
                                className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-800"
                            >

                                <CalendarDays
                                    size={18}
                                    className="text-teal-600"
                                />

                                Select Appointment Date

                            </label>

                            <input
                                id="appointment-date"
                                type="date"
                                value={selectedDate}
                                min={getLocalDate()}
                                onChange={handleDateChange}
                                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm font-semibold text-gray-800 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10 sm:max-w-sm"
                            />

                            <p className="mt-2 text-xs text-gray-500">
                                Availability is updated automatically when you change the date.
                            </p>

                        </div>

                        {/* Divider */}

                        <div className="border-t border-gray-100" />

                        {/* Loading */}

                        {loading && (

                            <div className="flex flex-col items-center justify-center py-12">

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50">

                                    <RefreshCw
                                        size={26}
                                        className="animate-spin text-teal-600"
                                    />

                                </div>

                                <p className="mt-4 text-sm font-semibold text-gray-700">
                                    Checking doctor availability...
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    Please wait while we find available slots.
                                </p>

                            </div>

                        )}

                        {/* Error */}

                        {!loading && error && (

                            <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4">

                                <AlertCircle
                                    size={20}
                                    className="mt-0.5 shrink-0 text-red-600"
                                />

                                <div className="flex-1">

                                    <p className="text-sm font-semibold text-red-700">
                                        Unable to load availability
                                    </p>

                                    <p className="mt-1 text-sm text-red-600">
                                        {error}
                                    </p>

                                </div>

                                <button
                                    type="button"
                                    onClick={handleRefresh}
                                    className="text-sm font-bold text-red-700 underline"
                                >
                                    Retry
                                </button>

                            </div>

                        )}

                        {/* No Doctors */}

                        {!loading &&
                            !error &&
                            doctors.length === 0 && (

                                <div className="rounded-2xl border border-amber-100 bg-amber-50 px-5 py-8 text-center">

                                    <CalendarDays
                                        size={35}
                                        className="mx-auto text-amber-600"
                                    />

                                    <h4 className="mt-4 font-bold text-gray-800">
                                        No Available Appointments
                                    </h4>

                                    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
                                        {successMessage ||
                                            "No doctors have available slots for the selected date. Please try another date."}
                                    </p>

                                </div>

                            )}

                        {/* Doctor Selection */}

                        {!loading &&
                            !error &&
                            doctors.length > 0 && (

                                <div>

                                    <div className="mb-4 flex items-center justify-between gap-3">

                                        <label
                                            htmlFor="doctor-select"
                                            className="flex items-center gap-2 text-sm font-bold text-gray-800"
                                        >

                                            <UserRound
                                                size={18}
                                                className="text-teal-600"
                                            />

                                            Select Doctor

                                        </label>

                                        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-700">
                                            {doctors.length} Available
                                        </span>

                                    </div>

                                    <select
                                        id="doctor-select"
                                        value={selectedDoctor}
                                        onChange={(event) =>
                                            handleDoctorChange(event.target.value)
                                        }
                                        className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-4 text-sm font-semibold text-gray-800 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"
                                    >

                                        <option value="">
                                            Choose a doctor
                                        </option>

                                        {doctors.map((doctor) => (

                                            <option
                                                key={doctor._id}
                                                value={doctor._id}
                                            >

                                                Dr. {doctor.firstName}{" "}
                                                {doctor.lastName} —{" "}
                                                {doctor.specialization}

                                            </option>

                                        ))}

                                    </select>

                                </div>

                            )}

                        {/* Selected Doctor Details */}

                        {!loading && activeDoctor && (

                            <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 to-cyan-50 p-5">

                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">

                                            <Stethoscope size={25} />

                                        </div>

                                        <div>

                                            <h4 className="font-bold text-gray-900">
                                                Dr. {activeDoctor.firstName}{" "}
                                                {activeDoctor.lastName}
                                            </h4>

                                            <p className="mt-1 text-sm text-teal-700">
                                                {activeDoctor.specialization}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-500">
                                                {activeDoctor.qualification || activeDoctor.department}
                                                {activeDoctor.experience
                                                    ? ` • ${activeDoctor.experience} years experience`
                                                    : ""}
                                            </p>

                                        </div>

                                    </div>

                                    <div className="rounded-xl border border-white bg-white/80 px-4 py-3">

                                        <p className="text-xs font-medium text-gray-500">
                                            Consultation Fee
                                        </p>

                                        <p className="mt-1 flex items-center text-lg font-extrabold text-teal-700">

                                            <IndianRupee size={17} />

                                            {Number(
                                                activeDoctor.consultationFee || 0
                                            ).toLocaleString("en-IN")}

                                        </p>

                                    </div>

                                </div>

                            </div>

                        )}

                        {/* Available Time Slots */}

                        {!loading && activeDoctor && (

                            <div>

                                <div className="mb-4 flex items-center justify-between gap-3">

                                    <label className="flex items-center gap-2 text-sm font-bold text-gray-800">

                                        <Clock
                                            size={18}
                                            className="text-teal-600"
                                        />

                                        Select Available Time

                                    </label>

                                    <span className="text-xs text-gray-500">
                                        {activeDoctor.availableSlots.length} slots
                                    </span>

                                </div>

                                {activeDoctor.availableSlots.length > 0 ? (

                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">

                                        {activeDoctor.availableSlots.map((slot) => (

                                            <button
                                                key={slot.value}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedTime(slot.value)
                                                }
                                                className={`rounded-xl border px-3 py-3.5 text-sm font-bold transition-all duration-200 ${
                                                    selectedTime === slot.value
                                                        ? "border-teal-600 bg-teal-600 text-white shadow-lg shadow-teal-600/20"
                                                        : "border-gray-200 bg-white text-gray-700 hover:border-teal-500 hover:bg-teal-50 hover:text-teal-700"
                                                }`}
                                            >

                                                <span className="flex items-center justify-center gap-2">

                                                    <Clock size={14} />

                                                    {slot.label}

                                                </span>

                                            </button>

                                        ))}

                                    </div>

                                ) : (

                                    <div className="rounded-xl border border-amber-100 bg-amber-50 p-5 text-center">

                                        <p className="text-sm font-semibold text-amber-800">
                                            No available slots for this doctor.
                                        </p>

                                        <p className="mt-1 text-xs text-amber-700">
                                            Please select another doctor or date.
                                        </p>

                                    </div>

                                )}

                            </div>

                        )}

                        {/* Selected Slot Summary */}

                        {!loading && activeDoctor && selectedTime && (

                            <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">

                                <CheckCircle2
                                    size={22}
                                    className="shrink-0 text-green-600"
                                />

                                <div>

                                    <p className="text-sm font-bold text-green-800">
                                        Appointment slot selected
                                    </p>

                                    <p className="mt-1 text-xs text-green-700">

                                        Dr. {activeDoctor.firstName}{" "}
                                        {activeDoctor.lastName} ·{" "}
                                        {selectedDate} ·{" "}
                                        {
                                            activeDoctor.availableSlots.find(
                                                slot => slot.value === selectedTime
                                            )?.label
                                        }

                                    </p>

                                </div>

                            </div>

                        )}

                        {/* Continue Button */}

                        {!loading &&
                            !error &&
                            doctors.length > 0 && (

                                <div className="border-t border-gray-100 pt-6">

                                    <button
                                        type="button"
                                        onClick={handleContinue}
                                        disabled={
                                            !selectedDoctor ||
                                            !selectedTime ||
                                            !activeDoctor
                                        }
                                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:from-teal-700 hover:to-cyan-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 sm:w-auto sm:min-w-64"
                                    >

                                        Continue to Booking

                                        <ArrowRight size={18} />

                                    </button>

                                    <p className="mt-3 text-xs text-gray-500">
                                        Your appointment will be confirmed after completing the booking process.
                                    </p>

                                </div>

                            )}

                    </div>

                </div>

                {/* Footer Note */}

                <p className="mt-6 text-center text-xs leading-6 text-gray-500">

                    <CheckCircle2
                        size={13}
                        className="mr-1 inline text-teal-600"
                    />

                    Appointment availability is subject to confirmation at booking.

                </p>

            </div>

        </section>
    );
};

export default BookConsultation;
