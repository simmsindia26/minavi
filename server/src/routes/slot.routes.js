import express from "express";

import * as controller from "../controllers/slot.controller.js";

import {
    verifyStaff,
    verifyPatient
} from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==========================================
   Staff
========================================== */

router.get(
    "/:doctorId",
    verifyStaff,
    controller.getAvailableSlots
);

/* ==========================================
   Patient Portal
========================================== */

router.get(
    "/patient/:doctorId",
    verifyPatient,
    controller.getAvailableSlots
);

export default router;