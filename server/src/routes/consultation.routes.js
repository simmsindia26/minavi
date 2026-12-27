import express from "express";

import * as controller
    from "../controllers/consultation.controller.js";

import {
    verifyStaff,
    verifyStaffOrDoctor,
    verifyDoctor,
    authorize
} from "../middleware/auth.middleware.js";


const router =
    express.Router();


/* =========================================================
   CREATE CONSULTATION
========================================================= */

router.post(
    "/",
    verifyDoctor,
    controller.createConsultation
);


/* =========================================================
   ALL CONSULTATIONS
========================================================= */

router.get(
    "/",
    verifyStaffOrDoctor,
    controller.getConsultations
);


/* =========================================================
   SINGLE CONSULTATION
========================================================= */

router.get(
    "/:id",
    verifyStaffOrDoctor,
    controller.getConsultation
);


/* =========================================================
   UPDATE CONSULTATION
========================================================= */

router.put(
    "/:id",
    verifyDoctor,
    controller.updateConsultation
);


/* =========================================================
   DELETE
========================================================= */

router.delete(
    "/:id",
    verifyStaff,
    authorize("ADMIN"),
    controller.deleteConsultation
);


/* =========================================================
   PATIENT CONSULTATION HISTORY
========================================================= */

router.get(
    "/patient/:patientId",
    verifyStaffOrDoctor,
    controller.patientHistory
);


export default router;