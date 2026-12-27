import doctorService from "../services/doctor.service.js";

/* ==========================================
   Create Doctor
========================================== */

export const createDoctor = async (req, res, next) => {

    try {

        const doctor = await doctorService.createDoctor(
            req.body
        );

        res.status(201).json({

            success: true,

            message: "Doctor created successfully",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get All Doctors
========================================== */

export const getDoctors = async (req, res, next) => {

    try {

        const doctors =
            await doctorService.getDoctors(
                req.query
            );

        res.json({

            success: true,

            data: doctors

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get Single Doctor
========================================== */

export const getDoctor = async (req, res, next) => {

    try {

        const doctor =
            await doctorService.getDoctor(
                req.params.id
            );

        res.json({

            success: true,

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Update Doctor
========================================== */

export const updateDoctor = async (req, res, next) => {

    try {

        const doctor =
            await doctorService.updateDoctor(

                req.params.id,

                req.body

            );

        res.json({

            success: true,

            message: "Doctor updated successfully",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Delete Doctor
========================================== */

export const deleteDoctor = async (req, res, next) => {

    try {

        await doctorService.deleteDoctor(
            req.params.id
        );

        res.json({

            success: true,

            message: "Doctor deleted successfully"

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Search Doctor
========================================== */

export const searchDoctors = async (req, res, next) => {

    try {

        const doctors =
            await doctorService.searchDoctors(
                req.query.search || ""
            );

        res.json({

            success: true,

            data: doctors

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Enable Login
========================================== */

export const enableDoctorLogin = async (req, res, next) => {

    try {

        const result =
            await doctorService.enableDoctorLogin(
                req.params.id
            );

        res.json({

            success: true,

            message: "Doctor login enabled",

            data: result

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Disable Login
========================================== */

export const disableDoctorLogin = async (req, res, next) => {

    try {

        const doctor =
            await doctorService.disableDoctorLogin(
                req.params.id
            );

        res.json({

            success: true,

            message: "Doctor login disabled",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Reset Password
========================================== */

export const resetPassword = async (req, res, next) => {

    try {

        const result =
            await doctorService.resetPassword(
                req.params.id
            );

        res.json({

            success: true,

            message: "Password reset successfully",

            data: result

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Consultation Status
========================================== */

export const updateConsultationStatus = async (

    req,

    res,

    next

) => {

    try {

        const doctor =
            await doctorService.updateConsultationStatus(

                req.params.id,

                req.body.status

            );

        res.json({

            success: true,

            message: "Consultation status updated",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Appointment Availability
========================================== */

export const updateAppointmentAvailability = async (

    req,

    res,

    next

) => {

    try {

        const doctor =
            await doctorService.updateAppointmentAvailability(

                req.params.id,

                req.body.acceptAppointments

            );

        res.json({

            success: true,

            message: "Availability updated",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Schedule
========================================== */

export const updateSchedule = async (

    req,

    res,

    next

) => {

    try {

        const doctor =
            await doctorService.updateSchedule(

                req.params.id,

                req.body

            );

        res.json({

            success: true,

            message: "Schedule updated",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Statistics
========================================== */

export const statistics = async (

    req,

    res,

    next

) => {

    try {

        const stats =
            await doctorService.statistics(
                req.params.id
            );

        res.json({

            success: true,

            data: stats

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Dropdown (Appointments)
========================================== */

export const dropdown = async (

    req,

    res,

    next

) => {

    try {

        const doctors =
            await doctorService.dropdown();

        res.json({

            success: true,

            data: doctors

        });

    }

    catch (err) {

        next(err);

    }

};
export const availableDoctors = async (req, res, next) => {

    try {

        const doctors =
            await doctorService.availableDoctors();

        res.json({

            success: true,

            data: doctors

        });

    }

    catch (err) {

        next(err);

    }

};

export const doctorsByDepartment = async (req, res, next) => {

    try {

        const doctors =
            await doctorService.doctorsByDepartment(
                req.params.department
            );

        res.json({

            success: true,

            data: doctors

        });

    }

    catch (err) {

        next(err);

    }

};
/* ==========================================
   Public Doctor Availability
========================================== */

export const publicAvailability = async (req, res, next) => {
    try {
        const { date } = req.query;

        if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid date in YYYY-MM-DD format"
            });
        }

        const doctors = await doctorService.publicAvailability(date);

        return res.status(200).json({
            success: true,
            message: doctors.length
                ? "Doctor availability fetched successfully"
                : "No doctors available on this date",
            data: doctors
        });
    } catch (error) {
        next(error);
    }
};