import Consultation from "../models/Consultation.js";
import Appointment from "../models/Appointment.js";
import Patient from "../models/Patient.js";


/* =========================================================
   CREATE CONSULTATION FROM APPOINTMENT
========================================================= */

const createConsultation = async (appointmentId) => {

    if (!appointmentId) {
        throw new Error("Appointment ID is required");
    }

    const appointment =
        await Appointment.findById(
            appointmentId
        );

    if (!appointment) {
        throw new Error(
            "Appointment not found"
        );
    }


    /* =====================================================
       CHECK STATUS
    ===================================================== */

    if (
        appointment.status === "CANCELLED" ||
        appointment.status === "NO_SHOW"
    ) {

        throw new Error(
            `Appointment cannot be used. Current status: ${appointment.status}`
        );

    }


    /* =====================================================
       PREVENT DUPLICATE
    ===================================================== */

    const existing =
        await Consultation.findOne({

            appointment: appointment._id,

            isActive: true

        });


    if (existing) {

        /*
         * If an existing consultation is already
         * completed, simply return it.
         */

        return await Consultation.findById(
            existing._id
        )
            .populate(
                "patient",
                `
                patientId
                firstName
                lastName
                mobile
                age
                gender
                bloodGroup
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
            )
            .populate(
                "appointment"
            );

    }


    /* =====================================================
       GET PATIENT
    ===================================================== */

    const patient =
        await Patient.findById(
            appointment.patient
        );


    if (!patient) {

        throw new Error(
            "Patient not found"
        );

    }


    /* =====================================================
       GET LAST CONSULTATION
    ===================================================== */

    const lastConsultation =
        await Consultation.findOne({

            patient: patient._id,

            isActive: true

        })
            .sort({
                consultationCount: -1
            });


    const consultationCount =
        lastConsultation
            ? lastConsultation.consultationCount + 1
            : 1;


    /* =====================================================
       CONSULTATION NUMBER
    ===================================================== */

    const consultationNumber =
        `CONS-${patient.patientId}-${String(
            consultationCount
        ).padStart(2, "0")}`;


    /* =====================================================
       CREATE CONSULTATION
    ===================================================== */

    const consultation =
        await Consultation.create({

            consultationNumber,

            consultationCount,

            appointment:
                appointment._id,

            patient:
                appointment.patient,

            doctor:
                appointment.doctor,

            status:
                "DRAFT"

        });


    /* =====================================================
       APPOINTMENT → IN CONSULTATION
    ===================================================== */

    appointment.status =
        "IN_CONSULTATION";

    appointment.consultationStartedAt =
        new Date();

    await appointment.save();


    /* =====================================================
       RETURN POPULATED
    ===================================================== */

    return Consultation.findById(
        consultation._id
    )
        .populate(
            "patient",
            `
            patientId
            firstName
            lastName
            mobile
            age
            gender
            bloodGroup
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
        )
        .populate(
            "appointment"
        );

};


/* =========================================================
   GET ALL CONSULTATIONS
========================================================= */

const getConsultations = async () => {

    return Consultation.find({

        isActive: true

    })
        .populate(
            "patient",
            "patientId firstName lastName"
        )
        .populate(
            "doctor",
            "doctorId firstName lastName specialization"
        )
        .populate(
            "appointment"
        )
        .sort({
            createdAt: -1
        });

};


/* =========================================================
   GET SINGLE CONSULTATION
========================================================= */

const getConsultation = async (id) => {

    if (!id) {
        throw new Error(
            "Consultation ID is required"
        );
    }


    const consultation =
        await Consultation.findById(id)

            .populate(
                "patient"
            )

            .populate(
                "doctor"
            )

            .populate(
                "appointment"
            );


    if (!consultation) {

        throw new Error(
            "Consultation not found"
        );

    }


    return consultation;

};


/* =========================================================
   UPDATE CONSULTATION
========================================================= */

const updateConsultation = async (
    id,
    data
) => {

    if (!id) {

        throw new Error(
            "Consultation ID is required"
        );

    }


    const consultation =
        await Consultation.findById(id);


    if (!consultation) {

        throw new Error(
            "Consultation not found"
        );

    }


    /*
     * Never allow these fields to be changed
     * from the frontend.
     */

    delete data.consultationNumber;

    delete data.consultationCount;

    delete data.patient;

    delete data.doctor;

    delete data.appointment;

    delete data.status;

    delete data.completedAt;

    delete data.isActive;


    Object.assign(
        consultation,
        data
    );


    await consultation.save();


    return Consultation.findById(id)

        .populate(
            "patient"
        )

        .populate(
            "doctor"
        )

        .populate(
            "appointment"
        );

};


/* =========================================================
   COMPLETE CONSULTATION
========================================================= */

const completeConsultation = async (
    id
) => {

    if (!id) {

        throw new Error(
            "Consultation ID is required"
        );

    }


    /* =====================================================
       FIND CONSULTATION
    ===================================================== */

    const consultation =
        await Consultation.findById(id);


    if (!consultation) {

        throw new Error(
            "Consultation not found"
        );

    }


    /* =====================================================
       FIND APPOINTMENT
    ===================================================== */

    const appointment =
        await Appointment.findById(
            consultation.appointment
        );


    if (!appointment) {

        throw new Error(
            "Related appointment not found"
        );

    }


    /* =====================================================
       ALREADY COMPLETED
    ===================================================== */

    if (
        consultation.status ===
        "COMPLETED"
    ) {

        /*
         * Keep appointment synchronized
         * even if consultation was already
         * completed earlier.
         */

        if (
            appointment.status !==
            "COMPLETED"
        ) {

            appointment.status =
                "COMPLETED";

            appointment.consultationCompletedAt =
                consultation.completedAt ||
                new Date();

            await appointment.save();

        }


        return Consultation.findById(
            consultation._id
        )
            .populate("patient")
            .populate("doctor")
            .populate("appointment");

    }


    /* =====================================================
       COMPLETE CONSULTATION
    ===================================================== */

    const completedAt =
        new Date();


    consultation.status =
        "COMPLETED";

    consultation.completedAt =
        completedAt;


    await consultation.save();


    /* =====================================================
       COMPLETE APPOINTMENT
    ===================================================== */

    appointment.status =
        "COMPLETED";

    appointment.consultationCompletedAt =
        completedAt;


    await appointment.save();


    /* =====================================================
       RETURN UPDATED CONSULTATION
    ===================================================== */

    return Consultation.findById(
        consultation._id
    )
        .populate(
            "patient"
        )
        .populate(
            "doctor"
        )
        .populate(
            "appointment"
        );

};


/* =========================================================
   DELETE CONSULTATION
========================================================= */

const deleteConsultation = async (
    id
) => {

    const consultation =
        await Consultation.findById(id);


    if (!consultation) {

        throw new Error(
            "Consultation not found"
        );

    }


    consultation.isActive =
        false;


    await consultation.save();


    return consultation;

};


/* =========================================================
   PATIENT HISTORY
========================================================= */

const patientHistory = async (
    patientId
) => {

    return Consultation.find({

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
            `
        )
        .populate(
            "appointment"
        )
        .sort({
            consultationCount: -1
        });

};


/* =========================================================
   EXPORT
========================================================= */

export default {

    createConsultation,

    getConsultations,

    getConsultation,

    updateConsultation,

    completeConsultation,

    deleteConsultation,

    patientHistory

};