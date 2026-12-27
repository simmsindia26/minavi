import Patient from "../models/Patient.js";

/* ==========================================
   Create Patient
========================================== */

const create = (data) =>
    Patient.create(data);


/* ==========================================
   Find By Mobile
========================================== */

const findByMobile = (mobile) =>
    Patient.findOne({ mobile });


/* ==========================================
   Find By Email
========================================== */

const findByEmail = (email) =>
    Patient.findOne({ email });


/* ==========================================
   Find By Patient ID
   Used for Login
========================================== */

const findByPatientId = (patientId) =>
    Patient
        .findOne({ patientId })
        .select("+password");


/* ==========================================
   Find By MongoDB ID
   Used for Password Change
========================================== */

const findById = (id) =>
    Patient
        .findById(id)
        .select("+password");


export default {

    create,

    findByMobile,

    findByEmail,

    findByPatientId,

    findById

};