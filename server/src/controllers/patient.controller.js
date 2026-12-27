import patientService from "../services/patient.service.js";
import Patient from "../models/Patient.js";
/**
 * Create Patient
 */
export const createPatient = async (req, res, next) => {

    try {

        const patient = await patientService.createPatient(req.body);

        res.status(201).json({

            success: true,

            message: "Patient registered successfully",

            data: patient

        });

    } catch (err) {

        next(err);

    }

};

/**
 * Get All Patients
 */
export const getPatients = async (req, res, next) => {

    try {

        const patients = await patientService.getPatients();

        res.json({

            success: true,

            data: patients

        });

    } catch (err) {

        next(err);

    }

};

/**
 * Search Patients
 */
export const searchPatients = async (req, res, next) => {

    try {

        const patients = await patientService.searchPatients(
            req.query.search || ""
        );

        res.json({

            success: true,

            data: patients

        });

    } catch (err) {

        next(err);

    }

};

/**
 * Get Patient
 */
export const getPatient = async (req, res, next) => {

    try {

        const patient = await patientService.getPatient(
            req.params.id
        );

        res.json({

            success: true,

            data: patient

        });

    } catch (err) {

        next(err);

    }

};

/**
 * Update Patient
 */
export const updatePatient = async (req, res, next) => {

    try {

        const patient = await patientService.updatePatient(
            req.params.id,
            req.body
        );

        res.json({

            success: true,

            message: "Patient updated successfully",

            data: patient

        });

    } catch (err) {

        next(err);

    }

};

/**
 * Delete Patient
 */
export const deletePatient = async (req, res, next) => {

    try {

        await patientService.deletePatient(
            req.params.id
        );

        res.json({

            success: true,

            message: "Patient deleted successfully"

        });

    } catch (err) {

        next(err);

    }

};

/**
 * Enable Patient Login
 */
export const enablePatientLogin = async (req, res, next) => {

    try {

        const result =
            await patientService.enablePatientLogin(
                req.params.id
            );

        res.json({

            success: true,

            message: "Patient login enabled",

            data: result

        });

    } catch (err) {

        next(err);

    }

};

/* ==========================================
   Get Patient Medical History
========================================== */

export const getMedicalHistory = async (req, res) => {

    try {

        const patient = await Patient.findById(
            req.params.id
        ).select(
            "patientId firstName lastName medicalHistory"
        );

        if (!patient) {

            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });

        }

        res.status(200).json({
            success: true,
            data: patient
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to load medical history"
        });

    }

};


/* ==========================================
   Update Patient Medical History
========================================== */

export const updateMedicalHistory = async (req, res) => {

    try {

        const {
            allergies,
            chronicDiseases,
            previousSurgeries,
            currentMedications,
            familyHistory,
            notes
        } = req.body;


        const patient = await Patient.findById(
            req.params.id
        );

        if (!patient) {

            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });

        }


        patient.medicalHistory = {

            allergies:
                Array.isArray(allergies)
                    ? allergies
                    : [],

            chronicDiseases:
                Array.isArray(chronicDiseases)
                    ? chronicDiseases
                    : [],

            previousSurgeries:
                Array.isArray(previousSurgeries)
                    ? previousSurgeries
                    : [],

            currentMedications:
                Array.isArray(currentMedications)
                    ? currentMedications
                    : [],

            familyHistory:
                familyHistory || "",

            notes:
                notes || ""

        };


        await patient.save();


        res.status(200).json({

            success: true,

            message: "Medical history updated successfully",

            data: patient.medicalHistory

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message: "Unable to update medical history"

        });

    }

};