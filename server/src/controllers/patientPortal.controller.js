import patientPortalService from "../services/patientPortal.service.js";
import patientService from "../services/patient.service.js";
import Consultation from "../models/Consultation.js";
/**
 * Patient Dashboard
 */
export const dashboard = async (req, res, next) => {

    try {

        const data = await patientPortalService.dashboard(
            req.patient._id
        );

        return res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};

/**
 * Logged-in Patient Profile
 */
export const getProfile = async (req, res, next) => {

    try {

        const patient = await patientService.getPatient(
            req.patient._id
        );

        return res.status(200).json({
            success: true,
            data: patient
        });

    } catch (err) {

        next(err);

    }

};

/**
 * Update Patient Profile
 */
export const updateProfile = async (req, res, next) => {

    try {

        const patient = await patientService.updateProfile(
            req.patient._id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: patient
        });

    } catch (err) {

        next(err);

    }

};
/* ==========================================
   PATIENT CONSULTATION HISTORY
========================================== */

export const getConsultations = async (req, res, next) => {
    try {
        // Patient ID comes from the verified JWT
        const patientId = req.patient._id;

        const consultations = await Consultation.find({
            patient: patientId,
            isActive: true
        })
            .populate(
                "doctor",
                "doctorId firstName lastName specialization department"
            )
            .populate("appointment")
            .sort({
                consultationCount: -1
            })
            .lean();

        // Normalize follow-up date for frontend
        const data = consultations.map((consultation) => {
            const followUpDate =
                consultation.followUpDate ||
                consultation.remedyAnalysis?.nextFollowUpDate ||
                consultation.remedyAnalysis?.followUpDate ||
                null;

            return {
                ...consultation,
                followUpDate,
                nextFollowUpDate:
                    consultation.remedyAnalysis?.nextFollowUpDate ||
                    consultation.followUpDate ||
                    null
            };
        });

        return res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        next(error);
    }
};