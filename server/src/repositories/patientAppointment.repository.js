import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";


/* ==========================================
   Get Available Doctors
========================================== */

const getDoctors = () =>

    Doctor.find({

        isActive: true,

        acceptAppointments: true,

        consultationStatus: "AVAILABLE"

    })

    .select(
        `
        doctorId
        firstName
        lastName
        qualification
        specialization
        department
        consultationFee
        followUpFee
        consultationStatus
        acceptAppointments
        availableDays
        startTime
        endTime
        slotDuration
        photo
        `
    )

    .sort({

        firstName: 1

    });


/* ==========================================
   Patient Appointment History
========================================== */

const appointments = (patientId) =>

    Appointment.find({

        patient: patientId,

        isActive: true

    })

    .populate(
        "doctor",
        `
        doctorId
        firstName
        lastName
        specialization
        department
        consultationFee
        followUpFee
        `
    )

    .sort({

        appointmentDate: -1,

        appointmentTime: -1

    });


/* ==========================================
   Single Appointment
========================================== */

const appointment = (id) =>

    Appointment.findById(id)

    .populate(
        "doctor",
        `
        doctorId
        firstName
        lastName
        specialization
        department
        consultationFee
        followUpFee
        `
    )

    .populate(
        "patient",
        `
        patientId
        firstName
        lastName
        mobile
        `
    );


/* ==========================================
   Doctor Appointments For Date
========================================== */

const doctorAppointments = (
    doctorId,
    appointmentDate
) => {

    const start =
        new Date(
            appointmentDate
        );

    start.setHours(
        0,
        0,
        0,
        0
    );


    const end =
        new Date(
            appointmentDate
        );

    end.setHours(
        23,
        59,
        59,
        999
    );


    return Appointment.find({

        doctor:
            doctorId,

        appointmentDate: {

            $gte:
                start,

            $lte:
                end

        },

        isActive:
            true,

        status: {

            $nin: [

                "CANCELLED",

                "NO_SHOW"

            ]

        }

    })

    .sort({

        tokenNumber: 1

    });

};


/* ==========================================
   Book Appointment
========================================== */

const createAppointment = (
    data
) =>

    Appointment.create(
        data
    );


/* ==========================================
   Cancel Appointment
========================================== */

const deleteAppointment = (
    id
) =>

    Appointment.findByIdAndUpdate(

        id,

        {

            status:
                "CANCELLED",

            cancelledAt:
                new Date(),

            cancelledBy:
                "PATIENT"

        },

        {

            new:
                true

        }

    );


/* ==========================================
   Upcoming Appointment
========================================== */

const upcomingAppointment = (
    patientId
) =>

    Appointment.findOne({

        patient:
            patientId,

        appointmentDate: {

            $gte:
                new Date()

        },

        isActive:
            true,

        status: {

            $nin: [

                "CANCELLED",

                "COMPLETED",

                "NO_SHOW"

            ]

        }

    })

    .populate(
        "doctor",
        `
        doctorId
        firstName
        lastName
        specialization
        department
        consultationFee
        followUpFee
        `
    )

    .sort({

        appointmentDate: 1,

        appointmentTime: 1

    });


/* ==========================================
   EXPORT
========================================== */

export default {

    getDoctors,

    appointments,

    appointment,

    doctorAppointments,

    createAppointment,

    deleteAppointment,

    upcomingAppointment

};