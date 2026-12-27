import prescriptionService
    from "../services/prescription.service.js";


/* =========================================================
   CREATE PRESCRIPTION
========================================================= */

export const createPrescription = async (
    req,
    res,
    next
) => {

    try {

        const {
            consultationId
        } = req.body;


        if (!consultationId) {

            return res.status(400).json({

                success: false,

                message:
                    "Consultation ID is required"

            });

        }


        const result =
            await prescriptionService.createPrescription(

                consultationId,

                req.doctor?._id,

                req.body

            );


        res.status(201).json({

            success: true,

            message:
                "Prescription created",

            data: result

        });

    } catch (error) {

        next(error);

    }

};