import DoctorDateSchedule
    from "../models/DoctorDateSchedule.js";


const normalizeDate = (date) => {

    const value =
        new Date(`${date}T00:00:00`);

    value.setHours(0, 0, 0, 0);

    return value;

};


/* ==========================================
   Get One Date
========================================== */

const findByDoctorAndDate = (
    doctorId,
    date
) => {

    const normalizedDate =
        normalizeDate(date);

    const nextDate =
        new Date(normalizedDate);

    nextDate.setDate(
        nextDate.getDate() + 1
    );

    return DoctorDateSchedule.findOne({

        doctor: doctorId,

        date: {
            $gte: normalizedDate,
            $lt: nextDate
        }

    }).populate(
        "doctor",
        "firstName lastName department specialization"
    );

};


/* ==========================================
   Get Date Range
========================================== */

const findByDoctorAndDateRange = (
    doctorId,
    from,
    to
) => {

    const start =
        normalizeDate(from);

    const end =
        normalizeDate(to);

    end.setDate(
        end.getDate() + 1
    );

    return DoctorDateSchedule.find({

        doctor: doctorId,

        date: {
            $gte: start,
            $lt: end
        }

    }).sort({

        date: 1

    });

};


/* ==========================================
   Create / Update Date Schedule
========================================== */

const upsert = async (
    doctorId,
    date,
    data
) => {

    const normalizedDate =
        normalizeDate(date);

    return DoctorDateSchedule.findOneAndUpdate(

        {
            doctor: doctorId,

            date: normalizedDate
        },

        {

            doctor: doctorId,

            date: normalizedDate,

            isWorking:
                data.isWorking,

            sessions:
                data.sessions || [],

            slotDuration:
                data.slotDuration || 15,

            maxPatients:
                data.maxPatients || 40,

            reason:
                data.reason || ""

        },

        {

            new: true,

            upsert: true,

            runValidators: true

        }

    );

};


/* ==========================================
   Delete Date Schedule
========================================== */

const remove = (
    doctorId,
    date
) => {

    const normalizedDate =
        normalizeDate(date);

    return DoctorDateSchedule.findOneAndDelete({

        doctor: doctorId,

        date: normalizedDate

    });

};


export default {

    findByDoctorAndDate,

    findByDoctorAndDateRange,

    upsert,

    remove

};