
import express from "express";

import {
    verifyDoctor
} from "../middleware/auth.middleware.js";

import * as controller from "../controllers/doctorPortal.controller.js";

const router = express.Router();

/* =========================================================
   DOCTOR DASHBOARD
========================================================= */

router.get(
    "/dashboard",
    verifyDoctor,
    controller.dashboard
);

/* =========================================================
   DOCTOR PROFILE
========================================================= */

router.get(
    "/profile",
    verifyDoctor,
    controller.getProfile
);

router.put(
    "/profile",
    verifyDoctor,
    controller.updateProfile
);

/* =========================================================
   DOCTOR HISTORY
========================================================= */

router.get(
    "/history",
    verifyDoctor,
    controller.history
);

/* =========================================================
   DOCTOR SCHEDULE
========================================================= */

router.put(
    "/schedule",
    verifyDoctor,
    controller.updateSchedule
);

export default router;
