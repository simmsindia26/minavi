
import repository from "../repositories/doctor.repository.js";
import generateDoctorId from "../utils/generateDoctorId.js";
import Appointment from "../models/Appointment.js";
import slotService from "./slot.service.js";
/* ==========================================
   Create Doctor
========================================== */

const createDoctor = async (data) => {
    data.doctorId = await generateDoctorId();
    data.hasLogin = false;
    data.mustChangePassword = false;
    data.password = null;

    return repository.create(data);
};

/* ==========================================
   Get All Doctors
========================================== */

const getDoctors = () => repository.findAll();

/* ==========================================
   Get Doctor
========================================== */

const getDoctor = (id) => repository.findById(id);

/* ==========================================
   Update Doctor
========================================== */

const updateDoctor = (id, data) => repository.update(id, data);

/* ==========================================
   Delete Doctor
========================================== */

const deleteDoctor = (id) => repository.remove(id);

/* ==========================================
   Search
========================================== */

const searchDoctors = (keyword) => repository.search(keyword);

/* ==========================================
   Enable Login
========================================== */

const enableDoctorLogin = async (id) => {
    const doctor = await repository.findById(id);

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    const password = "123456";

    // The Doctor schema pre-save hook hashes this password.
    doctor.password = password;
    doctor.hasLogin = true;
    doctor.mustChangePassword = true;

    await doctor.save();

    return {
        doctorId: doctor.doctorId,
        password,
        doctor: {
            id: doctor._id,
            name: `${doctor.firstName} ${doctor.lastName}`,
            department: doctor.department
        }
    };
};

/* ==========================================
   Disable Login
========================================== */

const disableDoctorLogin = async (id) => {
    const doctor = await repository.findById(id);

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    doctor.password = null;
    doctor.hasLogin = false;
    doctor.mustChangePassword = false;

    await doctor.save();

    return doctor;
};

/* ==========================================
   Reset Password
========================================== */

const resetPassword = async (id) => {
    const doctor = await repository.findById(id);

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    const password = "123456";

    // Let the schema pre-save hook hash it.
    // Do not manually bcrypt.hash() here.
    doctor.password = password;
    doctor.mustChangePassword = true;

    await doctor.save();

    return {
        doctorId: doctor.doctorId,
        password
    };
};

/* ==========================================
   Consultation Status
========================================== */

const updateConsultationStatus = (id, status) =>
    repository.updateConsultationStatus(id, status);

/* ==========================================
   Appointment Availability
========================================== */

const updateAppointmentAvailability = (id, acceptAppointments) =>
    repository.updateAppointmentAvailability(id, acceptAppointments);

/* ==========================================
   Update Schedule
========================================== */

const updateSchedule = (id, data) =>
    repository.updateSchedule(id, {
        availableDays: data.availableDays,
        startTime: data.startTime,
        endTime: data.endTime,
        slotDuration: data.slotDuration,
        maxPatientsPerDay: data.maxPatientsPerDay
    });

/* ==========================================
   Statistics
========================================== */

const statistics = async (id) => {
    return {
        appointments: 0,
        consultations: 0,
        completed: 0,
        cancelled: 0,
        postponed: 0,
        revenue: 0
    };
};

/* ==========================================
   Dropdown
========================================== */

const dropdown = () => repository.activeDoctors();

/* ==========================================
   Available Doctors
========================================== */

const availableDoctors = () => repository.availableDoctors();

/* ==========================================
   Department Doctors
========================================== */

const doctorsByDepartment = (department) =>
    repository.byDepartment(department);


/* ==========================================
   TIME HELPERS
========================================== */

// Convert 24-hour time to 12-hour display format.
const formatTime = (hours, minutes) => {
    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 || 12;

    return `${String(displayHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`;
};

// Normalize appointment times to HH:mm.
// Supports:
// 09:00
// 09:00 AM
// 01:00 PM
const normalizeTime = (value) => {
    if (!value) return null;

    const time = String(value).trim().toUpperCase();

    const match = time.match(
        /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/
    );

    if (!match) return null;

    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const period = match[3];

    if (minutes > 59 || hours > 23) return null;

    if (period) {
        if (hours < 1 || hours > 12) return null;

        if (period === "PM" && hours !== 12) {
            hours += 12;
        }

        if (period === "AM" && hours === 12) {
            hours = 0;
        }
    }

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

// Get current date and time in India.
const getIndiaDateTime = () => {
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).formatToParts(new Date());

    const values = {};

    for (const part of parts) {
        values[part.type] = part.value;
    }

    return {
        date: `${values.year}-${values.month}-${values.day}`,
        minutes: Number(values.hour) * 60 + Number(values.minute)
    };
};


/* ==========================================
   PUBLIC DOCTOR AVAILABILITY

   GET /api/doctors/availability?date=YYYY-MM-DD

   No patient login required.
========================================== */


const publicAvailability = async (date) => {

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error(
            "Invalid date. Use YYYY-MM-DD format."
        );
    }

    const selectedDate = new Date(
        `${date}T00:00:00.000Z`
    );

    if (
        Number.isNaN(selectedDate.getTime()) ||
        selectedDate.toISOString().slice(0, 10) !== date
    ) {
        throw new Error("Invalid appointment date");
    }

    // Current date in India.
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());

    if (date < parts) {
        return [];
    }

    const doctors = await repository.publicAppointmentDoctors();

    const result = [];

    for (const doctor of doctors) {

        try {

            // Use the SAME slot generator as appointment booking.
            const slots = await slotService.generateSlots(
                doctor._id,
                date
            );

            const availableSlots = slots
                .filter(slot => slot.available)
                .map(slot => {
                    const [hours, minutes] = slot.time
                        .split(":")
                        .map(Number);

                    const period = hours >= 12 ? "PM" : "AM";
                    const displayHour = hours % 12 || 12;

                    return {
                        value: slot.time,
                        label:
                            `${String(displayHour).padStart(2, "0")}:` +
                            `${String(minutes).padStart(2, "0")} ${period}`
                    };
                });

            if (availableSlots.length === 0) {
                continue;
            }

            result.push({
                _id: doctor._id,
                doctorId: doctor.doctorId,

                firstName: doctor.firstName,
                lastName: doctor.lastName,

                department: doctor.department,
                specialization: doctor.specialization,
                qualification: doctor.qualification,

                experience: doctor.experience,

                consultationFee: doctor.consultationFee,
                followUpFee: doctor.followUpFee,

                availableSlots
            });

        } catch (error) {
            console.error(
                `Availability error for doctor ${doctor._id}:`,
                error.message
            );
        }
    }

    return result;
};


/* ==========================================
   EXPORT SERVICE
========================================== */

export default {

    createDoctor,

    getDoctors,

    getDoctor,

    updateDoctor,

    deleteDoctor,

    searchDoctors,

    enableDoctorLogin,

    disableDoctorLogin,

    resetPassword,

    updateConsultationStatus,

    updateAppointmentAvailability,

    updateSchedule,

    statistics,

    dropdown,

    availableDoctors,

    doctorsByDepartment,

    publicAvailability

};
