
import express from "express";

import * as controller from "../controllers/prescription.controller.js";

import {
    verifyStaff,
    verifyDoctor,
    verifyStaffOrDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| PRESCRIPTION ROUTES
|--------------------------------------------------------------------------
| Base URL: /api/prescriptions
*/

/* CREATE PRESCRIPTION */
router.post(
    "/",
    verifyDoctor,
    controller.createPrescription
);

/* GET ALL PRESCRIPTIONS */
router.get(
    "/",
    verifyStaffOrDoctor,
    controller.getPrescriptions
);

/* GET PATIENT PRESCRIPTIONS */
router.get(
    "/patient/:patientId",
    verifyStaffOrDoctor,
    controller.getPatientPrescriptions
);

/* PRINT PRESCRIPTION */
router.get(
    "/:id/print",
    verifyStaffOrDoctor,
    controller.printPrescription
);

/* GET SINGLE PRESCRIPTION */
router.get(
    "/:id",
    verifyStaffOrDoctor,
    controller.getPrescription
);

/* UPDATE PRESCRIPTION */
router.put(
    "/:id",
    verifyDoctor,
    controller.updatePrescription
);

/* DELETE PRESCRIPTION */
router.delete(
    "/:id",
    verifyStaff,
    controller.deletePrescription
);

export default router;
