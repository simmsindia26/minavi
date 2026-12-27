import express from "express";

import * as controller from "../controllers/appointment.controller.js";

import {
    verifyStaff,
    verifyPatient,
    verifyStaffOrDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();

/* ==========================================
   Dashboard
========================================== */

router.get(
    "/dashboard",
    verifyStaff,
    controller.dashboard
);

/* ==========================================
   Today
========================================== */

router.get(
    "/today",
    verifyStaff,
    controller.todayAppointments
);

/* ==========================================
   Create
========================================== */

router.post(
    "/",
    verifyStaff,
    controller.createAppointment
);

/* ==========================================
   All Appointments
========================================== */

router.get(
    "/",
    verifyStaff,
    controller.getAppointments
);

/* ==========================================
   Doctor Appointments
========================================== */

router.get(
    "/doctor/:doctorId",
    verifyStaff,
    controller.doctorAppointments
);

/* ==========================================
   Doctor Queue
========================================== */

router.get(
    "/doctor/:doctorId/queue",
    verifyStaff,
    controller.queue
);

/* ==========================================
   Doctor Calendar
========================================== */

router.get(
    "/doctor/:doctorId/calendar",
    verifyStaff,
    controller.calendar
);

/* ==========================================
   Patient Appointments
========================================== */

router.get(
    "/patient/:patientId",
    verifyStaffOrDoctor,
    controller.patientAppointments
);
/* ==========================================
   Single Appointment
========================================== */

router.get(
    "/:id",
    verifyStaff,
    controller.getAppointment
);

/* ==========================================
   Update
========================================== */

router.put(
    "/:id",
    verifyStaff,
    controller.updateAppointment
);

/* ==========================================
   Delete
========================================== */

router.delete(
    "/:id",
    verifyStaff,
    controller.deleteAppointment
);

/* ==========================================
   Check In
========================================== */

router.patch(
    "/:id/check-in",
    verifyStaff,
    controller.checkIn
);

/* ==========================================
   Waiting
========================================== */

router.patch(
    "/:id/waiting",
    verifyStaff,
    controller.waiting
);

/* ==========================================
   Start Consultation
========================================== */

router.patch(
    "/:id/start",
    verifyStaff,
    controller.startConsultation
);

/* ==========================================
   Complete
========================================== */

router.patch(
    "/:id/complete",
    verifyStaff,
    controller.complete
);

/* ==========================================
   Cancel
========================================== */

router.patch(
    "/:id/cancel",
    verifyStaff,
    controller.cancel
);

/* ==========================================
   Postpone
========================================== */

router.patch(
    "/:id/postpone",
    verifyStaff,
    controller.postpone
);

/* ==========================================
   Reschedule
========================================== */

router.patch(
    "/:id/reschedule",
    verifyStaff,
    controller.reschedule
);

router.patch(
    "/:id/payment",
    verifyStaff,
    controller.verifyPayment
);

/* ==========================================
   Patient Portal
========================================== */

router.get(
    "/portal/my-appointments",
    verifyPatient,
    async (req, res, next) => {

        req.params.patientId = req.patient._id;

        controller.patientAppointments(
            req,
            res,
            next
        );

    }
);

router.post(
    "/portal/book",
    verifyPatient,
    async (req, res, next) => {

        req.body.patient = req.patient._id;

        req.body.source = "PATIENT";

        controller.createAppointment(
            req,
            res,
            next
        );

    }
);

router.patch(
    "/portal/:id/cancel",
    verifyPatient,
    async (req, res, next) => {

        req.body.cancelledBy = "PATIENT";

        controller.cancel(
            req,
            res,
            next
        );

    }
);

export default router;