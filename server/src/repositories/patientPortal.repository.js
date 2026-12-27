import Appointment from "../models/Appointment.js";
import Consultation from "../models/Consultation.js";
import Prescription from "../models/Prescription.js";

const appointmentCount = (patientId) =>
    Appointment.countDocuments({
        patient: patientId
    });

const consultationCount = (patientId) =>
    Consultation.countDocuments({
        patient: patientId
    });

const prescriptionCount = (patientId) =>
    Prescription.countDocuments({
        patient: patientId
    });

const upcomingAppointment = (patientId) =>
    Appointment.findOne({

        patient: patientId,

        appointmentDate: {
            $gte: new Date()
        }

    })

        .populate(
            "doctor",
            "name specialization"
        )

        .sort({
            appointmentDate: 1
        });

const latestPrescription = (patientId) =>
    Prescription.findOne({

        patient: patientId

    })

        .sort({
            createdAt: -1
        });

export default {

    appointmentCount,

    consultationCount,

    prescriptionCount,

    upcomingAppointment,

    latestPrescription

};