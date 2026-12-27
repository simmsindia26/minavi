import express from "express";

import * as controller
    from "../controllers/doctorPatient.controller.js";

import {
    verifyDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==========================================
   DOCTOR PATIENT PROFILE
========================================== */

router.get(
    "/:id",
    verifyDoctor,
    controller.getPatient
);

/* ==========================================
   PATIENT APPOINTMENTS
========================================== */

router.get(
    "/:id/appointments",
    verifyDoctor,
    controller.getAppointments
);

/* ==========================================
   PATIENT CONSULTATIONS
========================================== */

router.get(
    "/:id/consultations",
    verifyDoctor,
    controller.getConsultations
);

/* ==========================================
   PATIENT PRESCRIPTIONS
========================================== */

router.get(
    "/:id/prescriptions",
    verifyDoctor,
    controller.getPrescriptions
);

export default router;