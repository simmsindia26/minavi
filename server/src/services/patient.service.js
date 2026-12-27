import repository from "../repositories/patient.repository.js";
import generatePatientId from "../utils/generatePatientId.js";

/**
 * Create Patient
 */
const createPatient = async (data) => {

    data.patientId = await generatePatientId();

    data.hasLogin = false;

    data.mustChangePassword = false;

    data.password = null;

    return repository.create(data);

};

/**
 * Get All Patients
 */
const getPatients = () => repository.findAll();

/**
 * Get Single Patient
 */
const getPatient = (id) => repository.findById(id);

/**
 * Update Patient
 */
const updatePatient = (id, data) =>
    repository.update(id, data);

/**
 * Delete Patient
 */
const deletePatient = (id) =>
    repository.remove(id);

/**
 * Search Patients
 */
const searchPatients = (keyword) =>
    repository.search(keyword);

/**
 * Enable / Reset Patient Login
 */
const enablePatientLogin = async (id) => {

    const patient = await repository.findById(id);

    if (!patient) {
        throw new Error("Patient not found");
    }

    const plainPassword = "123456";

    // Let the pre-save hook hash it
    patient.password = plainPassword;

    patient.hasLogin = true;

    patient.mustChangePassword = true;

    await patient.save();

    return {

        patientId: patient.patientId,

        password: plainPassword,

        patient: {

            id: patient._id,

            name: `${patient.firstName} ${patient.lastName}`,

            mobile: patient.mobile

        }

    };

};

/**
 * Disable Patient Login
 */
const disablePatientLogin = async (id) => {

    const patient = await repository.findById(id);

    if (!patient) {
        throw new Error("Patient not found");
    }

    patient.password = null;

    patient.hasLogin = false;

    patient.mustChangePassword = false;

    await patient.save();

    return patient;

};
const updateProfile = async (id, data) => {

    delete data.patientId;
    delete data.password;
    delete data.hasLogin;
    delete data.mustChangePassword;
    delete data.isActive;

    return repository.update(id, data);

};

export default {

    createPatient,

    getPatients,

    getPatient,

    updatePatient,

    deletePatient,

    searchPatients,

    enablePatientLogin,

    disablePatientLogin,
    updateProfile

};