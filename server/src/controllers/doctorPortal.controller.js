
import doctorPortalService from "../services/doctorPortal.service.js";

/* =========================================================
   DASHBOARD
========================================================= */

export const dashboard = async (req, res, next) => {
    try {
        res.set({
            "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
            Pragma: "no-cache",
            Expires: "0"
        });

        const { period = "week", from, to } = req.query;

        if (!["day", "week", "month", "custom"].includes(period)) {
            return res.status(400).json({
                success: false,
                message: "Invalid dashboard period."
            });
        }

        if (period === "custom" && (!from || !to)) {
            return res.status(400).json({
                success: false,
                message: "Start date and end date are required."
            });
        }

        const data = await doctorPortalService.dashboard(
            req.doctor._id,
            { period, from, to }
        );

        return res.status(200).json({
            success: true,
            message: "Doctor dashboard fetched successfully.",
            data
        });

    } catch (error) {
        next(error);
    }
};

/* =========================================================
   GET PROFILE
========================================================= */

export const getProfile = async (req, res, next) => {
    try {
        const data = await doctorPortalService.getProfile(
            req.doctor._id
        );

        res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        next(error);
    }
};

/* =========================================================
   UPDATE PROFILE
========================================================= */

export const updateProfile = async (req, res, next) => {
    try {
        const data = await doctorPortalService.updateProfile(
            req.doctor._id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Profile updated successfully.",
            data
        });
    } catch (error) {
        next(error);
    }
};

/* =========================================================
   HISTORY
========================================================= */

export const history = async (req, res, next) => {
    try {
        const data = await doctorPortalService.history(
            req.doctor._id
        );

        res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        next(error);
    }
};

/* =========================================================
   UPDATE SCHEDULE
========================================================= */

export const updateSchedule = async (req, res, next) => {
    try {
        const data = await doctorPortalService.updateSchedule(
            req.doctor._id,
            req.body
        );

        res.status(200).json({
            success: true,
            message: "Schedule updated successfully.",
            data
        });
    } catch (error) {
        next(error);
    }
};
