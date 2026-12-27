import Prescription from "../models/Prescription.js";


/* =========================================================
   CREATE
========================================================= */

const create = (data) =>
    Prescription.create(data);


/* =========================================================
   FIND BY ID
========================================================= */

const findById = (id) =>
    Prescription
        .findById(id)
        .populate(
            "patient",
            `
            patientId
            firstName
            lastName
            gender
            dob
            age
            bloodGroup
            mobile
            email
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
            qualification
            registrationNumber
            `
        )
        .populate(
            "appointment"
        )
        .populate(
            "consultation"
        );


/* =========================================================
   FIND BY CONSULTATION
========================================================= */

const findByConsultation = (consultationId) =>
    Prescription
        .findOne({
            consultation: consultationId,
            isActive: true
        })
        .populate(
            "patient",
            `
            patientId
            firstName
            lastName
            gender
            dob
            age
            bloodGroup
            mobile
            email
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
        .populate("appointment")
        .populate("consultation");


/* =========================================================
   PATIENT PRESCRIPTION HISTORY
========================================================= */

const findByPatient = (patientId) =>
    Prescription
        .find({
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
            "appointment",
            `
            appointmentNumber
            appointmentDate
            appointmentTime
            status
            `
        )
        .populate(
            "consultation",
            `
            consultationNumber
            consultationCount
            diagnosis
            status
            createdAt
            `
        )
        .sort({
            createdAt: -1
        });


/* =========================================================
   DOCTOR PRESCRIPTION HISTORY
========================================================= */

const findByDoctor = (doctorId) =>
    Prescription
        .find({
            doctor: doctorId,
            isActive: true
        })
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
            "appointment",
            `
            appointmentNumber
            appointmentDate
            appointmentTime
            `
        )
        .populate(
            "consultation",
            `
            consultationNumber
            consultationCount
            status
            `
        )
        .sort({
            createdAt: -1
        });


/* =========================================================
   UPDATE
========================================================= */

const update = (id, data) =>
    Prescription.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );


/* =========================================================
   SOFT DELETE
========================================================= */

const remove = (id) =>
    Prescription.findByIdAndUpdate(
        id,
        {
            isActive: false
        },
        {
            new: true
        }
    );


export default {

    create,

    findById,

    findByConsultation,

    findByPatient,

    findByDoctor,

    update,

    remove

};