import appointmentService from "../services/appointment.service.js";

/* ==========================================
   Create Appointment
========================================== */

export const createAppointment = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.createAppointment(
                req.body
            );

        res.status(201).json({

            success: true,

            message: "Appointment booked successfully",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get All
========================================== */

export const getAppointments = async (
    req,
    res,
    next
) => {

    try {

        const appointments =
            await appointmentService.getAppointments();

        res.json({

            success: true,

            data: appointments

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get One
========================================== */

export const getAppointment = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.getAppointment(
                req.params.id
            );

        res.json({

            success: true,

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Update
========================================== */

export const updateAppointment = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.updateAppointment(

                req.params.id,

                req.body

            );

        res.json({

            success: true,

            message: "Appointment updated successfully",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Delete
========================================== */

export const deleteAppointment = async (
    req,
    res,
    next
) => {

    try {

        await appointmentService.deleteAppointment(
            req.params.id
        );

        res.json({

            success: true,

            message: "Appointment deleted successfully"

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Today's Appointments
========================================== */

export const todayAppointments = async (
    req,
    res,
    next
) => {

    try {

        const appointments =
            await appointmentService.todayAppointments();

        res.json({

            success: true,

            data: appointments

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Doctor Appointments
========================================== */

export const doctorAppointments = async (
    req,
    res,
    next
) => {

    try {

        const appointments =
            await appointmentService.doctorAppointments(

                req.params.doctorId,

                req.query.date

            );

        res.json({

            success: true,

            data: appointments

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Patient Appointments
========================================== */

export const patientAppointments = async (
    req,
    res,
    next
) => {

    try {

        const appointments =
            await appointmentService.patientAppointments(
                req.params.patientId
            );

        res.json({

            success: true,

            data: appointments

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Calendar
========================================== */

export const calendar = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await appointmentService.calendar(

                req.params.doctorId,

                req.query.start,

                req.query.end

            );

        res.json({

            success: true,

            data

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Check In
========================================== */

export const checkIn = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.checkIn(
                req.params.id
            );

        res.json({

            success: true,

            message: "Patient checked in",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Waiting
========================================== */

export const waiting = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.waiting(
                req.params.id
            );

        res.json({

            success: true,

            message: "Patient moved to waiting queue",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Start Consultation
========================================== */

export const startConsultation = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.startConsultation(
                req.params.id
            );

        res.json({

            success: true,

            message: "Consultation started",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Complete
========================================== */

export const complete = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.complete(
                req.params.id
            );

        res.json({

            success: true,

            message: "Consultation completed",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Cancel
========================================== */

export const cancel = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.cancel(

                req.params.id,

                req.body.cancelledBy,

                req.body.reason

            );

        res.json({

            success: true,

            message: "Appointment cancelled",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Postpone
========================================== */

export const postpone = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.postpone(

                req.params.id,

                req.body.appointmentDate,

                req.body.appointmentTime,

                req.body.reason

            );

        res.json({

            success: true,

            message: "Appointment postponed",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Reschedule
========================================== */

export const reschedule = async (
    req,
    res,
    next
) => {

    try {

        const appointment =
            await appointmentService.reschedule(

                req.params.id,

                req.body.appointmentDate,

                req.body.appointmentTime,

                req.body.reason

            );

        res.json({

            success: true,

            message: "Appointment rescheduled",

            data: appointment

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Queue
========================================== */

export const queue = async (
    req,
    res,
    next
) => {

    try {

        const queue =
            await appointmentService.queue(

                req.params.doctorId,

                req.query.date

            );

        res.json({

            success: true,

            data: queue

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Dashboard
========================================== */

export const dashboard = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await appointmentService.dashboard();

        res.json({

            success: true,

            data

        });

    }

    catch (err) {

        next(err);

    }

};
/* =========================================================
   VERIFY PAYMENT
========================================================= */

export const verifyPayment = async (
    req,
    res,
    next
) => {

    try {

        const {
            paymentStatus,
            paymentAmount
        } = req.body;


        if (!paymentStatus) {

            return res.status(400).json({

                success: false,

                message:
                    "Payment status is required"

            });

        }


        const appointment =
            await appointmentService.verifyPayment(

                req.params.id,

                paymentStatus,

                paymentAmount

            );


        return res.json({

            success: true,

            message:
                "Payment updated successfully",

            data:
                appointment

        });

    }

    catch (error) {

        next(error);

    }

};