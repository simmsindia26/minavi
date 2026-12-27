import express from "express";

import * as controller
    from "../controllers/consultation.controller.js";

import {
    verifyDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();


/* =========================================================
   CREATE / START CONSULTATION
   POST /api/doctor/consultations
========================================================= */

router.post(
    "/",
    verifyDoctor,
    controller.createConsultation
);


/* =========================================================
   GET CONSULTATION
   GET /api/doctor/consultations/:id
========================================================= */

router.get(
    "/:id",
    verifyDoctor,
    controller.getConsultation
);


/* =========================================================
   UPDATE CONSULTATION
   PUT /api/doctor/consultations/:id
========================================================= */

router.put(
    "/:id",
    verifyDoctor,
    controller.updateConsultation
);


/* =========================================================
   COMPLETE CONSULTATION
   PATCH /api/doctor/consultations/:id/complete
========================================================= */

router.patch(
    "/:id/complete",
    verifyDoctor,
    controller.completeConsultation
);


export default router;