import repository
    from "../repositories/doctorPatient.repository.js";


/* ==========================================
   GET PATIENT
========================================== */

const getPatient = async (
    patientId,
    doctorId
) => {

    const patient =
        await repository.findPatient(
            patientId,
            doctorId
        );

    if (!patient) {

        const error =
            new Error(
                "Patient not found or patient is not associated with this doctor"
            );

        error.statusCode = 404;

        throw error;

    }

    return patient;

};


/* ==========================================
   GET APPOINTMENTS
========================================== */

const getAppointments = async (
    patientId,
    doctorId
) => {

    return repository.findAppointments(
        patientId,
        doctorId
    );

};


/* ==========================================
   GET CONSULTATIONS
========================================== */

const getConsultations = async (
    patientId,
    doctorId
) => {

    return repository.findConsultations(
        patientId,
        doctorId
    );

};


/* ==========================================
   GET PRESCRIPTIONS
========================================== */

const getPrescriptions = async (
    patientId,
    doctorId
) => {

    return repository.findPrescriptions(
        patientId,
        doctorId
    );

};


export default {

    getPatient,

    getAppointments,

    getConsultations,

    getPrescriptions

};