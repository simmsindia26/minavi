
import Doctor from "../models/Doctor.js";
import DoctorSchedule from "../models/DoctorSchedule.js";
import DoctorLeave from "../models/DoctorLeave.js";
import Appointment from "../models/Appointment.js";

import doctorDateScheduleRepository
    from "../repositories/doctorDateSchedule.repository.js";

/* ==========================================
   TIME HELPERS
========================================== */

const toMinutes = (time) => {
    if (!time) return null;

    const match = String(time).trim().match(
        /^(\d{1,2}):(\d{2})$/
    );

    if (!match) return null;

    const hours = Number(match[1]);
    const minutes = Number(match[2]);

    if (
        hours < 0 ||
        hours > 23 ||
        minutes < 0 ||
        minutes > 59
    ) {
        return null;
    }

    return hours * 60 + minutes;
};

const toTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return (
        `${String(hours).padStart(2, "0")}:` +
        `${String(mins).padStart(2, "0")}`
    );
};

/* ==========================================
   NORMALIZE TIME

   Supports:
   09:00
   09:00 AM
   01:00 PM
========================================== */

const normalizeTime = (value) => {
    if (!value) return null;

    const match = String(value)
        .trim()
        .toUpperCase()
        .match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);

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

    return toTime(hours * 60 + minutes);
};

/* ==========================================
   NORMALIZE DATE

   Appointment dates are stored at UTC midnight.
========================================== */

const normalizeDate = (date) => {
    const dateString =
        date instanceof Date
            ? date.toISOString().slice(0, 10)
            : String(date).slice(0, 10);

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
        throw new Error("Invalid appointment date");
    }

    const appointmentDate = new Date(
        `${dateString}T00:00:00.000Z`
    );

    if (
        Number.isNaN(appointmentDate.getTime()) ||
        appointmentDate.toISOString().slice(0, 10) !== dateString
    ) {
        throw new Error("Invalid appointment date");
    }

    const nextDate = new Date(appointmentDate);
    nextDate.setUTCDate(nextDate.getUTCDate() + 1);

    return {
        dateString,
        appointmentDate,
        nextDate
    };
};

/* ==========================================
   GET WEEKDAY
========================================== */

const getWeekday = (date) => {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: "UTC"
    }).format(date);
};

/* ==========================================
   GENERATE SLOTS
========================================== */

const generateSlots = async (doctorId, date) => {

    /* ==========================================
       DOCTOR
    ========================================== */

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    if (!doctor.isActive) {
        throw new Error("Doctor inactive");
    }

    if (!doctor.acceptAppointments) {
        throw new Error(
            "Doctor not accepting appointments"
        );
    }

    if (doctor.consultationStatus === "ON_LEAVE") {
        return [];
    }

    /* ==========================================
       APPOINTMENT DATE
    ========================================== */

    const {
        dateString,
        appointmentDate,
        nextDate
    } = normalizeDate(date);

    const day = getWeekday(appointmentDate);

    /* ==========================================
       DATE-WISE SCHEDULE
       Takes priority over weekly schedule.
    ========================================== */

    let schedule =
        await doctorDateScheduleRepository.findByDoctorAndDate(
            doctorId,
            dateString
        );

    /* ==========================================
       WEEKLY SCHEDULE FALLBACK
    ========================================== */

    if (!schedule) {
        schedule = await DoctorSchedule.findOne({
            doctor: doctorId,
            day
        });
    }

    /* ==========================================
       NO SCHEDULE
    ========================================== */

    if (!schedule) {
        return [];
    }

    if (schedule.isWorking === false) {
        return [];
    }

    if (
        !Array.isArray(schedule.sessions) ||
        schedule.sessions.length === 0
    ) {
        return [];
    }

    /* ==========================================
       DOCTOR LEAVE
    ========================================== */

    const leave = await DoctorLeave.findOne({
        doctor: doctorId,
        status: "APPROVED",
        fromDate: {
            $lt: nextDate
        },
        toDate: {
            $gte: appointmentDate
        }
    }).lean();

    if (leave) {
        return [];
    }

    /* ==========================================
       SLOT DURATION
    ========================================== */

    const slotDuration = Number(
        schedule.slotDuration ||
        doctor.slotDuration ||
        15
    );

    if (
        !Number.isFinite(slotDuration) ||
        slotDuration <= 0
    ) {
        throw new Error("Invalid slot duration");
    }

    /* ==========================================
       GENERATE SESSION SLOTS
    ========================================== */

    const slots = [];
    const generatedTimes = new Set();

    for (const session of schedule.sessions) {

        if (!session.startTime || !session.endTime) {
            continue;
        }

        const start = toMinutes(session.startTime);
        const end = toMinutes(session.endTime);

        if (
            start === null ||
            end === null ||
            start >= end
        ) {
            continue;
        }

        for (
            let minutes = start;
            minutes + slotDuration <= end;
            minutes += slotDuration
        ) {
            const time = toTime(minutes);

            // Avoid duplicate slots across overlapping sessions.
            if (generatedTimes.has(time)) {
                continue;
            }

            generatedTimes.add(time);

            slots.push({
                time,
                available: true
            });
        }
    }

    if (slots.length === 0) {
        return [];
    }

    /* ==========================================
       FETCH EXISTING APPOINTMENTS

       Exclude only appointments that have
       released their original slot.
    ========================================== */

    const appointments = await Appointment.find({
        doctor: doctorId,

        appointmentDate: {
            $gte: appointmentDate,
            $lt: nextDate
        },

        isActive: true,

        status: {
            $nin: [
                "CANCELLED",
                "POSTPONED",
                "RESCHEDULED"
            ]
        }
    })
    .select(
        "appointmentTime slot status"
    )
    .lean();

    /* ==========================================
       BOOKED TIMES
    ========================================== */

    const bookedTimes = new Set();

    for (const appointment of appointments) {

        const appointmentTime = normalizeTime(
            appointment.appointmentTime
        );

        const slotTime = normalizeTime(
            appointment.slot
        );

        if (appointmentTime) {
            bookedTimes.add(appointmentTime);
        }

        if (slotTime) {
            bookedTimes.add(slotTime);
        }
    }

    /* ==========================================
       DAILY PATIENT LIMIT
    ========================================== */

    const dailyLimit = Number(
        doctor.maxPatientsPerDay
    ) || 40;

    const dailyLimitReached =
        appointments.length >= dailyLimit;

    /* ==========================================
       MARK SLOT AVAILABILITY
    ========================================== */

    const availableSlots = slots.map((slot) => {

        const isBooked = bookedTimes.has(slot.time);

        return {
            ...slot,
            available:
                !isBooked && !dailyLimitReached
        };
    });

    return availableSlots;
};

/* ==========================================
   EXPORT
========================================== */

export default {
    generateSlots
};
