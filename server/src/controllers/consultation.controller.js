import consultationService from "../services/consultation.service.js";

/* ==========================================
   CREATE CONSULTATION
========================================== */

export const createConsultation = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await consultationService.createConsultation(
                req.body.appointmentId
            );

        res.status(201).json({

            success: true,

            message:
                "Consultation created",

            data: result

        });

    } catch (err) {

        next(err);

    }

};


/* ==========================================
   GET ALL CONSULTATIONS
========================================== */

export const getConsultations = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await consultationService.getConsultations();

        res.json({

            success: true,

            data: result

        });

    } catch (err) {

        next(err);

    }

};


/* ==========================================
   GET SINGLE CONSULTATION
========================================== */

export const getConsultation = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await consultationService.getConsultation(
                req.params.id
            );

        res.json({

            success: true,

            data: result

        });

    } catch (err) {

        next(err);

    }

};


/* ==========================================
   UPDATE CONSULTATION
========================================== */

export const updateConsultation = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await consultationService.updateConsultation(

                req.params.id,

                req.body

            );

        res.json({

            success: true,

            message: "Consultation updated",

            data: result

        });

    } catch (err) {

        next(err);

    }

};


/* ==========================================
   COMPLETE CONSULTATION
========================================== */

export const completeConsultation = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await consultationService.completeConsultation(
                req.params.id
            );

        res.json({

            success: true,

            message: "Consultation completed",

            data: result

        });

    } catch (err) {

        next(err);

    }

};


/* ==========================================
   DELETE CONSULTATION
========================================== */

export const deleteConsultation = async (
    req,
    res,
    next
) => {

    try {

        await consultationService.deleteConsultation(
            req.params.id
        );

        res.json({

            success: true,

            message: "Deleted"

        });

    } catch (err) {

        next(err);

    }

};


/* ==========================================
   PATIENT CONSULTATION HISTORY
========================================== */

export const patientHistory = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await consultationService.patientHistory(
                req.params.patientId
            );

        res.json({

            success: true,

            data: result

        });

    } catch (err) {

        next(err);

    }

};