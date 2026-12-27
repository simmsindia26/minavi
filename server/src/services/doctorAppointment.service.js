import Appointment from "../models/Appointment.js";

/* ==========================================
   Today's Appointments
========================================== */

const getAppointments = async (doctorId) => {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);

    tomorrow.setDate(today.getDate() + 1);

    return await Appointment.find({

        doctor: doctorId,

        appointmentDate: {

            $gte: today,

            $lt: tomorrow

        }

    })

    .populate(

        "patient",

        "patientId firstName lastName age gender mobile"

    )

    .sort({

        tokenNumber: 1

    });

};

/* ==========================================
   Start Consultation
========================================== */

const startConsultation = async (id) => {

    return await Appointment.findByIdAndUpdate(

        id,

        {

            status: "IN_CONSULTATION"

        },

        {

            new: true

        }

    );

};

/* ==========================================
   Complete Consultation
========================================== */

const completeConsultation = async (id) => {

    return await Appointment.findByIdAndUpdate(

        id,

        {

            status: "COMPLETED"

        },

        {

            new: true

        }

    );

};

/* ==========================================
   Cancel Appointment
========================================== */

const cancelAppointment = async (id) => {

    return await Appointment.findByIdAndUpdate(

        id,

        {

            status: "CANCELLED"

        },

        {

            new: true

        }

    );

};

/* ==========================================
   No Show
========================================== */

const noShowAppointment = async (id) => {

    return await Appointment.findByIdAndUpdate(

        id,

        {

            status: "NO_SHOW"

        },

        {

            new: true

        }

    );

};

/* ==========================================
   Postpone Appointment
========================================== */

const postponeAppointment = async (

    id,

    body

) => {

    return await Appointment.findByIdAndUpdate(

        id,

        {

            appointmentDate:

                body.appointmentDate,

            appointmentTime:

                body.appointmentTime,

            status: "POSTPONED"

        },

        {

            new: true

        }

    );

};

/* =========================================================
   GET ALL DOCTOR APPOINTMENTS
========================================================= */

const getAllAppointments = async (
    doctorId
) => {

    const appointments =
        await Appointment.find({

            doctor: doctorId,

            isActive: true

        })

        .populate(
            "patient",
            `
            patientId
            firstName
            lastName
            age
            gender
            mobile
            bloodGroup
            `
        )

        .sort({

            appointmentDate: -1,

            appointmentTime: -1,

            createdAt: -1

        });


    return appointments;

};

export default {

    getAppointments,

    startConsultation,

    completeConsultation,

    cancelAppointment,

    noShowAppointment,

    postponeAppointment,

    getAllAppointments

};