import Patient from "../models/Patient.js";
import Appointment from "../models/Appointment.js";
import Consultation from "../models/Consultation.js";
import Prescription from "../models/Prescription.js";


/* ==========================================
   FIND PATIENT

   Only allow the doctor to access a patient
   who has an appointment with that doctor.
========================================== */

const findPatient = async (
    patientId,
    doctorId
) => {

    const appointment =
        await Appointment.findOne({

            patient: patientId,

            doctor: doctorId

        });

    if (!appointment) {

        return null;

    }

    return Patient.findById(
        patientId
    )
        .select("-password")
        .lean();

};


/* ==========================================
   PATIENT APPOINTMENTS
========================================== */

const findAppointments = (
    patientId,
    doctorId
) => {

    return Appointment.find({

        patient: patientId,

        doctor: doctorId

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
            photo
            `

        )

        .sort({

            appointmentDate: -1,

            appointmentTime: -1

        })

        .lean();

};


/* ==========================================
   PATIENT CONSULTATIONS
========================================== */

const findConsultations = (
    patientId,
    doctorId
) => {

    return Consultation.find({

        patient: patientId,

        doctor: doctorId

    })

        .populate(

            "doctor",

            `
            doctorId
            firstName
            lastName
            specialization
            department
            `

        )

        .sort({

            createdAt: -1

        })

        .lean();

};


/* ==========================================
   PATIENT PRESCRIPTIONS
========================================== */

const findPrescriptions = (
    patientId,
    doctorId
) => {

    return Prescription.find({

        patient: patientId,

        doctor: doctorId

    })

        .populate(

            "doctor",

            `
            doctorId
            firstName
            lastName
            specialization
            department
            `

        )

        .sort({

            createdAt: -1

        })

        .lean();

};


/* ==========================================
   EXPORT
========================================== */

export default {

    findPatient,

    findAppointments,

    findConsultations,

    findPrescriptions

};