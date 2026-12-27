import Appointment from "../models/Appointment.js";

/* ==========================================
   Create
========================================== */

const create = (data) =>
    Appointment.create(data);

/* ==========================================
   Find All
========================================== */

const findAll = () =>
    Appointment.find()

        .populate("patient")

        .populate("doctor")

        .sort({

            appointmentDate: -1,

            appointmentTime: 1

        });

/* ==========================================
   Find By ID
========================================== */

const findById = (id) =>
    Appointment.findById(id)

        .populate("patient")

        .populate("doctor");

/* ==========================================
   Today's Appointments
========================================== */

const todayAppointments = (date) =>
    Appointment.find({

        appointmentDate: date,

        isActive: true

    })

        .populate("patient")

        .populate("doctor")

        .sort({

            appointmentTime: 1

        });

/* ==========================================
   Doctor Appointments
========================================== */

const doctorAppointments = (

    doctorId,

    date = null

) => {

    const filter = {

        doctor: doctorId,

        isActive: true

    };

    if (date)
        filter.appointmentDate = date;

    return Appointment.find(filter)

        .populate("patient")

        .sort({

            appointmentDate: -1,

            appointmentTime: 1

        });

};

/* ==========================================
   Patient Appointments
========================================== */

const patientAppointments = (

    patientId

) =>

    Appointment.find({

        patient: patientId,

        isActive: true

    })

        .populate("doctor")

        .sort({

            appointmentDate: -1,

            appointmentTime: 1

        });

/* ==========================================
   Calendar
========================================== */

const calendar = (

    doctorId,

    start,

    end

) =>

    Appointment.find({

        doctor: doctorId,

        appointmentDate: {

            $gte: start,

            $lte: end

        },

        isActive: true

    });

/* ==========================================
   Update
========================================== */

const update = (

    id,

    data

) =>

    Appointment.findByIdAndUpdate(

        id,

        data,

        {

            new: true,

            runValidators: true

        }

    )

        .populate("patient")

        .populate("doctor");

/* ==========================================
   Check In
========================================== */

const checkIn = (id) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "CHECKED_IN",

            checkedInAt: new Date()

        },

        {

            new: true

        }

    );

/* ==========================================
   Waiting
========================================== */

const waiting = (id) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "WAITING"

        },

        {

            new: true

        }

    );

/* ==========================================
   Start Consultation
========================================== */

const startConsultation = (id) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "IN_CONSULTATION",

            consultationStartedAt: new Date()

        },

        {

            new: true

        }

    );

/* ==========================================
   Complete
========================================== */

const complete = (id) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "COMPLETED",

            consultationCompletedAt: new Date()

        },

        {

            new: true

        }

    );

/* ==========================================
   Cancel
========================================== */

const cancel = (

    id,

    cancelledBy,

    reason

) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "CANCELLED",

            cancelledAt: new Date(),

            cancelledBy,

            cancellationReason: reason

        },

        {

            new: true

        }

    );

/* ==========================================
   Postpone
========================================== */

const postpone = (

    id,

    newDate,

    newTime,

    reason

) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "POSTPONED",

            postponedFrom: new Date(),

            postponedReason: reason,

            appointmentDate: newDate,

            appointmentTime: newTime,

            slot: newTime

        },

        {

            new: true

        }

    );


    /* =========================================================
   UPDATE PAYMENT
========================================================= */

const updatePayment = (
    id,
    data
) => {

    return Appointment.findByIdAndUpdate(

        id,

        data,

        {
            new: true,
            runValidators: true
        }

    )

    .populate(
        "patient",
        `
        patientId
        firstName
        lastName
        mobile
        `
    )

    .populate(
        "doctor",
        `
        doctorId
        firstName
        lastName
        specialization
        department
        `
    );

};

/* ==========================================
   Reschedule
========================================== */

const reschedule = (

    id,

    newDate,

    newTime,

    reason

) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            status: "RESCHEDULED",

            rescheduledFrom: new Date(),

            rescheduledReason: reason,

            appointmentDate: newDate,

            appointmentTime: newTime,

            slot: newTime

        },

        {

            new: true

        }

    );

/* ==========================================
   Soft Delete
========================================== */

const remove = (id) =>
    Appointment.findByIdAndUpdate(

        id,

        {

            isActive: false

        },

        {

            new: true

        }

    );

/* ==========================================
   Dashboard Counts
========================================== */

const count = (filter = {}) =>
    Appointment.countDocuments(filter);

/* ==========================================
   Queue
========================================== */

const queue = (

    doctorId,

    date

) =>
    Appointment.find({

        doctor: doctorId,

        appointmentDate: date,

        status: {

            $in: [

                "CHECKED_IN",

                "WAITING",

                "IN_CONSULTATION"

            ]

        }

    })

        .populate("patient")

        .sort({

            tokenNumber: 1

        });

export default {

    create,

    findAll,

    findById,

    todayAppointments,

    doctorAppointments,

    patientAppointments,

    calendar,

    update,

    checkIn,

    waiting,

    startConsultation,

    complete,

    cancel,

    postpone,

    reschedule,

    remove,

    count,

    queue,

    updatePayment

};