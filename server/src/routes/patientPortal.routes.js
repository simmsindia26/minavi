
import express from "express";
import * as controller from "../controllers/patientPortal.controller.js";
import { verifyPatient } from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==========================
   Patient Dashboard
========================== */

router.get(
    "/dashboard",
    verifyPatient,
    controller.dashboard
);

/* ==========================
   Patient Profile
========================== */

router.get(
    "/profile",
    verifyPatient,
    controller.getProfile
);

router.put(
    "/profile",
    verifyPatient,
    controller.updateProfile
);

/* ==========================
   Patient Consultations
========================== */

router.get(
    "/consultations",
    verifyPatient,
    controller.getConsultations
);

export default router;
