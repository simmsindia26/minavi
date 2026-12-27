import express from "express";

import * as controller
    from "../controllers/doctorAppointment.controller.js";

import {
    verifyDoctor
} from "../middleware/auth.middleware.js";


const router = express.Router();
router.get(
    "/appointments/all",
    verifyDoctor,
    controller.getAllAppointments
);

router.get(
    "/appointments",
    verifyDoctor,
    controller.getAppointments
);


router.patch(
    "/appointments/:id/start",
    verifyDoctor,
    controller.startConsultation
);


router.patch(
    "/appointments/:id/complete",
    verifyDoctor,
    controller.completeConsultation
);


router.patch(
    "/appointments/:id/postpone",
    verifyDoctor,
    controller.postponeAppointment
);


router.patch(
    "/appointments/:id/cancel",
    verifyDoctor,
    controller.cancelAppointment
);


router.patch(
    "/appointments/:id/no-show",
    verifyDoctor,
    controller.noShowAppointment
);


export default router;