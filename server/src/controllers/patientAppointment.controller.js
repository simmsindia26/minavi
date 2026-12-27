import patientAppointmentService from "../services/patientAppointment.service.js";

export const doctors = async (req, res, next) => {

    try {

        const data =
            await patientAppointmentService.getDoctors();

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};

export const appointments = async (req, res, next) => {

    try {

        const data =
            await patientAppointmentService.getAppointments(
                req.patient._id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};

export const slots = async (req, res, next) => {

    try {

        const data =
            await patientAppointmentService.availableSlots(
                req.query.doctor,
                req.query.date
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};

export const book = async (req, res, next) => {

    try {

        const data =
            await patientAppointmentService.bookAppointment(
                req.patient._id,
                req.body
            );

        res.status(201).json({
            success: true,
            message: "Appointment Booked",
            data
        });

    } catch (err) {

        next(err);

    }

};

export const cancel = async (req, res, next) => {

    try {

        const data =
            await patientAppointmentService.cancelAppointment(
                req.params.id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};
/* ==========================================
   GET PATIENT PRESCRIPTIONS
========================================== */

export const prescriptions = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await patientAppointmentService
                .getPrescriptions(
                    req.patient._id
                );

        res.json({

            success: true,

            data

        });

    } catch (err) {

        next(err);

    }

};
export const submitPayment = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await patientAppointmentService.submitPayment(

                req.params.id,

                req.patient._id,

                req.body,

                req.file

            );


        return res.json({

            success: true,

            message:
                "Payment submitted for verification",

            data

        });

    } catch (error) {

        next(error);

    }

};

/* =========================================================
   PATIENT CONSULTATIONS
========================================================= */

export const consultations = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await patientAppointmentService
                .getConsultations(
                    req.patient._id
                );


        return res.json({

            success: true,

            data

        });

    }

    catch (err) {

        next(err);

    }

};