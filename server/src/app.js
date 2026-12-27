
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";

/* ===========================
   STAFF ROUTES
=========================== */

import authRoutes from "./routes/auth.routes.js";
import patientRoutes from "./routes/patient.routes.js";
import doctorRoutes from "./routes/doctor.routes.js";
import appointmentRoutes from "./routes/appointment.routes.js";
import prescriptionRoutes from "./routes/prescription.routes.js";
import billingRoutes from "./routes/billing.routes.js";
import consultationRoutes from "./routes/consultation.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import doctorScheduleRoutes from "./routes/doctorSchedule.routes.js";
import slotRoutes from "./routes/slot.routes.js";

/* ===========================
   PATIENT ROUTES
=========================== */

import patientAuthRoutes from "./routes/patientAuth.route.js";
import patientPortalRoutes from "./routes/patientPortal.routes.js";
import patientAppointmentRoutes from "./routes/patientAppointment.routes.js";

/* ===========================
   DOCTOR ROUTES
=========================== */

import doctorAuthRoutes from "./routes/doctorAuth.routes.js";
import doctorPortalRoutes from "./routes/doctorPortal.routes.js";
import doctorAppointmentRoutes from "./routes/doctorAppointment.routes.js";
import doctorDateScheduleRoutes from "./routes/doctorDateSchedule.routes.js";
import doctorPatientRoutes from "./routes/doctorPatient.routes.js";
import doctorPrescriptionRoutes from "./routes/doctorPescription.routes.js";
import doctorConsultationRoutes from "./routes/doctorConsultation.routes.js";

const app = express();

/* =========================================================
   CACHE CONFIGURATION
========================================================= */

// Disable Express ETag generation
app.set("etag", false);

// Disable caching for API responses
app.use("/api", (req, res, next) => {
    res.set({
        "Cache-Control":
            "no-store, no-cache, must-revalidate, proxy-revalidate",
        Pragma: "no-cache",
        Expires: "0",
        "Surrogate-Control": "no-store"
    });

    next();
});

/* =========================================================
   GLOBAL MIDDLEWARE
========================================================= */

app.use(
    cors({
        origin: true,
        credentials: true
    })
);

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);

app.use(cookieParser());

/* =========================================================
   HEALTH / HOME
========================================================= */

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Minavi Health Care API"
    });
});

/* =========================================================
   STAFF MODULE
========================================================= */

// Authentication
app.use("/api/auth", authRoutes);

// Patients
app.use("/api/patients", patientRoutes);

// Doctors
app.use("/api/doctors", doctorRoutes);

// Doctor Weekly Schedule
app.use("/api/doctor-schedules", doctorScheduleRoutes);

// Appointments
app.use("/api/appointments", appointmentRoutes);

// Slots
app.use("/api/slots", slotRoutes);

// Prescriptions
app.use("/api/prescriptions", prescriptionRoutes);

// Billing
app.use("/api/billings", billingRoutes);

// Consultations
app.use("/api/consultations", consultationRoutes);

// Dashboard
app.use("/api/dashboard", dashboardRoutes);

/* =========================================================
   DOCTOR MODULE
========================================================= */

// Doctor Authentication
app.use("/api/doctor-auth", doctorAuthRoutes);

// Doctor Patients
app.use("/api/doctor/patients", doctorPatientRoutes);

// Doctor Consultations
app.use("/api/doctor/consultations", doctorConsultationRoutes);

// Doctor Prescriptions
app.use("/api/doctor/prescriptions", doctorPrescriptionRoutes);

// Doctor Portal
app.use("/api/doctor", doctorPortalRoutes);

// Doctor Appointments
app.use("/api/doctor", doctorAppointmentRoutes);

// Doctor Date Schedule
app.use("/api/doctor-date-schedules", doctorDateScheduleRoutes);

/* =========================================================
   PATIENT MODULE
========================================================= */

// Patient Authentication
app.use("/api/patient-auth", patientAuthRoutes);

// Patient Portal
app.use("/api/patient", patientPortalRoutes);

// Patient Appointments
app.use("/api/patient", patientAppointmentRoutes);

/* =========================================================
   404 HANDLER
========================================================= */

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route Not Found",
        path: req.originalUrl
    });
});

/* =========================================================
   ERROR HANDLER
========================================================= */

app.use((err, req, res, next) => {
    console.error("API ERROR:", err);

    const status =
        err.status ||
        err.statusCode ||
        500;

    res.status(status).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

export default app;
