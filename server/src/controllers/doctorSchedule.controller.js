import doctorScheduleService from "../services/doctorSchedule.service.js";

/* ==========================================
   Create Schedule
========================================== */

export const createSchedule = async (
    req,
    res,
    next
) => {

    try {

        const schedule =
            await doctorScheduleService.createSchedule(
                req.body
            );

        res.status(201).json({

            success: true,

            message: "Schedule created successfully",

            data: schedule

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get All
========================================== */

export const getSchedules = async (
    req,
    res,
    next
) => {

    try {

        const schedules =
            await doctorScheduleService.getSchedules();

        res.json({

            success: true,

            data: schedules

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get By ID
========================================== */

export const getSchedule = async (
    req,
    res,
    next
) => {

    try {

        const schedule =
            await doctorScheduleService.getSchedule(
                req.params.id
            );

        res.json({

            success: true,

            data: schedule

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get Doctor Schedule
========================================== */

export const getDoctorSchedule = async (
    req,
    res,
    next
) => {

    try {

        const schedule =
            await doctorScheduleService.getDoctorSchedule(
                req.params.doctorId
            );

        res.json({

            success: true,

            data: schedule

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Get Doctor Day Schedule
========================================== */

export const getDoctorDaySchedule = async (
    req,
    res,
    next
) => {

    try {

        const schedule =
            await doctorScheduleService.getDoctorDaySchedule(

                req.params.doctorId,

                req.params.day

            );

        res.json({

            success: true,

            data: schedule

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Save Weekly Schedule
========================================== */

export const saveWeeklySchedule = async (
    req,
    res,
    next
) => {

    try {

        const schedule =
            await doctorScheduleService.saveWeeklySchedule(

                req.params.doctorId,

                req.body

            );

        res.json({

            success: true,

            message: "Schedule saved successfully",

            data: schedule

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Update Schedule
========================================== */

export const updateSchedule = async (
    req,
    res,
    next
) => {

    try {

        const schedule =
            await doctorScheduleService.updateSchedule(

                req.params.id,

                req.body

            );

        res.json({

            success: true,

            message: "Schedule updated successfully",

            data: schedule

        });

    }

    catch (err) {

        next(err);

    }

};

/* ==========================================
   Delete Schedule
========================================== */

export const deleteSchedule = async (
    req,
    res,
    next
) => {

    try {

        await doctorScheduleService.deleteSchedule(
            req.params.id
        );

        res.json({

            success: true,

            message: "Schedule deleted successfully"

        });

    }

    catch (err) {

        next(err);

    }

};