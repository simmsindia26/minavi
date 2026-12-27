import slotService from "../services/slot.service.js";

/* ==========================================
   Available Slots
========================================== */

export const getAvailableSlots = async (
    req,
    res,
    next
) => {

    try {

        const { doctorId } = req.params;

        const { date } = req.query;

        if (!date) {

            return res.status(400).json({

                success: false,

                message: "Date is required"

            });

        }

        const slots =
            await slotService.generateSlots(
                doctorId,
                date
            );

        res.json({

            success: true,

            data: slots

        });

    }

    catch (err) {

        next(err);

    }

};