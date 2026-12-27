import express from "express";

import * as controller
    from "../controllers/doctorPrescription.controller.js";

import {
    verifyDoctor
} from "../middleware/auth.middleware.js";


const router = express.Router();


/* =========================================================
   CREATE PRESCRIPTION

   POST
   /api/doctor/prescriptions
========================================================= */

router.post(
    "/",
    verifyDoctor,
    controller.createPrescription
);


export default router;