import Consultation from "../models/Consultation.js";
import Appointment from "../models/Appointment.js";


/* =========================================================
   GET CONSULTATION
   GET /api/doctor/consultations/:id
========================================================= */

export const getConsultation = async (
    req,
    res,
    next
) => {

    try {

        const consultation =
            await Consultation.findById(
                req.params.id
            )
            .populate("patient")
            .populate(
                "doctor",
                "doctorId firstName lastName specialization department"
            )
            .populate("appointment");


        if (!consultation) {

            return res.status(404).json({

                success: false,

                message:
                    "Consultation not found"

            });

        }


        /* =====================================================
           DOCTOR OWNERSHIP
        ===================================================== */

        if (
            !consultation.doctor ||
            consultation.doctor._id.toString() !==
            req.doctor._id.toString()
        ) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized to access this consultation"

            });

        }


        res.json({

            success: true,

            data: consultation

        });

    } catch (error) {

        next(error);

    }

};


/* =========================================================
   UPDATE CONSULTATION
   PUT /api/doctor/consultations/:id
========================================================= */

export const updateConsultation = async (
    req,
    res,
    next
) => {

    try {

        const consultation =
            await Consultation.findById(
                req.params.id
            );


        if (!consultation) {

            return res.status(404).json({

                success: false,

                message:
                    "Consultation not found"

            });

        }


        /* =====================================================
           DOCTOR OWNERSHIP
        ===================================================== */

        if (
            consultation.doctor.toString() !==
            req.doctor._id.toString()
        ) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized"

            });

        }


        /* =====================================================
           COMPLETED CONSULTATION CANNOT BE MODIFIED
        ===================================================== */

        if (
            consultation.status ===
            "COMPLETED"
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Completed consultation cannot be modified"

            });

        }


        /* =====================================================
           ALLOWED FIELDS
        ===================================================== */

        const allowedFields = [

            "vitals",

            "chiefComplaint",

            "presentIllness",

            "pastHistory",

            "familyHistory",

            "examination",

            "diagnosis",

            "notes",

            "advice",

            "followUpDate"

        ];


        for (
            const field of allowedFields
        ) {

            if (
                req.body[field] !== undefined
            ) {

                consultation[field] =
                    req.body[field];

            }

        }


        await consultation.save();


        /* =====================================================
           RETURN UPDATED CONSULTATION
        ===================================================== */

        const result =
            await Consultation.findById(
                consultation._id
            )
            .populate("patient")
            .populate(
                "doctor",
                "doctorId firstName lastName specialization department"
            )
            .populate("appointment");


        res.json({

            success: true,

            message:
                "Consultation updated",

            data: result

        });

    } catch (error) {

        next(error);

    }

};


/* =========================================================
   COMPLETE CONSULTATION
   PATCH /api/doctor/consultations/:id/complete
========================================================= */

export const completeConsultation = async (
    req,
    res,
    next
) => {

    try {

        /* ==========================================
           FIND CONSULTATION
        ========================================== */

        const consultation =
            await Consultation.findById(
                req.params.id
            );

        if (!consultation) {

            return res.status(404).json({

                success: false,

                message:
                    "Consultation not found"

            });

        }


        /* ==========================================
           DOCTOR OWNERSHIP
        ========================================== */

        if (
            consultation.doctor.toString() !==
            req.doctor._id.toString()
        ) {

            return res.status(403).json({

                success: false,

                message:
                    "You are not authorized"

            });

        }


        /* ==========================================
           APPOINTMENT ID
        ========================================== */

        const appointmentId =
            consultation.appointment;

        if (!appointmentId) {

            return res.status(400).json({

                success: false,

                message:
                    "Consultation has no appointment linked"

            });

        }


        console.log(
            "COMPLETING CONSULTATION:",
            consultation._id.toString()
        );

        console.log(
            "RELATED APPOINTMENT:",
            appointmentId.toString()
        );


        /* ==========================================
           FIND APPOINTMENT
        ========================================== */

        const appointment =
            await Appointment.findById(
                appointmentId
            );

        if (!appointment) {

            return res.status(404).json({

                success: false,

                message:
                    "Related appointment not found"

            });

        }


        console.log(
            "OLD APPOINTMENT STATUS:",
            appointment.status
        );


        /* ==========================================
           COMPLETE CONSULTATION
        ========================================== */

        consultation.status =
            "COMPLETED";

        consultation.completedAt =
            new Date();

        await consultation.save();


        /* ==========================================
           COMPLETE APPOINTMENT
        ========================================== */

        appointment.status =
            "COMPLETED";

        appointment.consultationCompletedAt =
            consultation.completedAt;

        await appointment.save();


        console.log(
            "NEW APPOINTMENT STATUS:",
            appointment.status
        );


        /* ==========================================
           VERIFY DATABASE UPDATE
        ========================================== */

        const verifiedAppointment =
            await Appointment.findById(
                appointment._id
            );

        console.log(
            "DATABASE APPOINTMENT STATUS:",
            verifiedAppointment.status
        );


        /* ==========================================
           RETURN UPDATED CONSULTATION
        ========================================== */

        const result =
            await Consultation.findById(
                consultation._id
            )

            .populate("patient")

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

            .populate("appointment");


        return res.json({

            success: true,

            message:
                "Consultation completed successfully",

            data: result

        });

    } catch (error) {

        console.error(
            "COMPLETE CONSULTATION ERROR:",
            error
        );

        next(error);

    }

};