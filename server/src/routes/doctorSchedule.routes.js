
import express from "express";

import * as controller from "../controllers/doctorSchedule.controller.js";

import {
    verifyStaff,
    verifyDoctor,
    verifyStaffOrDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==========================================
   Create Schedule - Staff Only
========================================== */

router.post(
    "/",
    verifyStaff,
    controller.createSchedule
);

/* ==========================================
   Get All Schedules - Staff Only
========================================== */

router.get(
    "/",
    verifyStaff,
    controller.getSchedules
);

/* ==========================================
   Doctor Weekly Schedule
   Staff + Doctor
========================================== */

router.get(
    "/doctor/:doctorId",
    verifyStaffOrDoctor,
    controller.getDoctorSchedule
);

/* ==========================================
   Doctor Day Schedule
   Staff + Doctor
========================================== */

router.get(
    "/doctor/:doctorId/:day",
    verifyStaffOrDoctor,
    controller.getDoctorDaySchedule
);

/* ==========================================
   Save Weekly Schedule
   Staff + Doctor
========================================== */

router.put(
    "/doctor/:doctorId",
    verifyStaffOrDoctor,
    controller.saveWeeklySchedule
);

/* ==========================================
   Get Single Schedule - Staff Only
========================================== */

router.get(
    "/:id",
    verifyStaff,
    controller.getSchedule
);

/* ==========================================
   Update Schedule - Staff Only
========================================== */

router.put(
    "/:id",
    verifyStaff,
    controller.updateSchedule
);

/* ==========================================
   Delete Schedule - Staff Only
========================================== */

router.delete(
    "/:id",
    verifyStaff,
    controller.deleteSchedule
);

export default router;
