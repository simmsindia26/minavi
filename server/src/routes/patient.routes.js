
import express from "express";

import * as controller from "../controllers/patient.controller.js";

import {
    verifyStaff,
    verifyStaffOrDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();

/* =========================================================
   PATIENT CRUD
========================================================= */

/* Create patient - Staff only */

router.post(
    "/",
    verifyStaff,
    controller.createPatient
);


/* Get all patients - Staff + Doctor */

router.get(
    "/",
    verifyStaffOrDoctor,
    controller.getPatients
);


/* Search patients - Staff + Doctor */

router.get(
    "/search",
    verifyStaffOrDoctor,
    controller.searchPatients
);


/* =========================================================
   MEDICAL HISTORY
========================================================= */

/* View medical history - Staff + Doctor */

router.get(
    "/:id/medical-history",
    verifyStaffOrDoctor,
    controller.getMedicalHistory
);


/* Update medical history - Staff + Doctor */

router.put(
    "/:id/medical-history",
    verifyStaffOrDoctor,
    controller.updateMedicalHistory
);


/* =========================================================
   SINGLE PATIENT
========================================================= */

/* View patient profile - Staff + Doctor */

router.get(
    "/:id",
    verifyStaffOrDoctor,
    controller.getPatient
);


/* Edit patient - Staff only */

router.put(
    "/:id",
    verifyStaff,
    controller.updatePatient
);


/* Delete patient - Staff only */

router.delete(
    "/:id",
    verifyStaff,
    controller.deletePatient
);


/* =========================================================
   LOGIN MANAGEMENT
========================================================= */

/* Enable patient login - Staff only */

router.patch(
    "/:id/enable-login",
    verifyStaff,
    controller.enablePatientLogin
);

export default router;
