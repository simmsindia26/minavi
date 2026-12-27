
import express from "express";
import * as controller from "../controllers/doctor.controller.js";
import { verifyStaff } from "../middleware/auth.middleware.js";

const router = express.Router();

// Public routes
router.get("/", controller.getDoctors);
router.get("/availability", controller.publicAvailability);

// Protected doctor routes
router.post("/", verifyStaff, controller.createDoctor);
router.get("/search", verifyStaff, controller.searchDoctors);
router.get("/dropdown", verifyStaff, controller.dropdown);
router.get("/available", verifyStaff, controller.availableDoctors);
router.get("/department/:department", verifyStaff, controller.doctorsByDepartment);

// Login management
router.patch("/:id/enable-login", verifyStaff, controller.enableDoctorLogin);
router.patch("/:id/disable-login", verifyStaff, controller.disableDoctorLogin);
router.patch("/:id/reset-password", verifyStaff, controller.resetPassword);

// Availability management
router.patch("/:id/consultation-status", verifyStaff, controller.updateConsultationStatus);
router.patch("/:id/appointment-availability", verifyStaff, controller.updateAppointmentAvailability);

// Schedule
router.patch("/:id/schedule", verifyStaff, controller.updateSchedule);

// Statistics
router.get("/:id/statistics", verifyStaff, controller.statistics);

// Doctor ID routes — keep these after specific routes
router.get("/:id", verifyStaff, controller.getDoctor);
router.put("/:id", verifyStaff, controller.updateDoctor);
router.delete("/:id", verifyStaff, controller.deleteDoctor);

export default router;
