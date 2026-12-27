import express from "express";

import * as controller from "../controllers/patientAppointment.controller.js";

import * as patientAppointmentController
    from "../controllers/patientAppointment.controller.js";
import {
    verifyPatient
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get(
    "/doctors",
    verifyPatient,
    controller.doctors
);

router.get(
    "/appointments",
    verifyPatient,
    controller.appointments
);

router.get(
    "/available-slots",
    verifyPatient,
    controller.slots
);

router.post(
    "/book-appointment",
    verifyPatient,
    controller.book
);

router.delete(
    "/appointments/:id",
    verifyPatient,
    controller.cancel
);
router.get(
    "/prescriptions",
    verifyPatient,
    controller.prescriptions
);
router.post(
    "/appointments/:id/payment",
    verifyPatient,
    patientAppointmentController.submitPayment
);

router.get(
    "/consultations",
    verifyPatient,
    patientAppointmentController.consultations
);
export default router;