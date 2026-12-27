import dashboardService from "../services/dashboard.service.js";

export const getDashboard = async (req, res, next) => {

    try {

        const dashboard =
            await dashboardService.getDashboard();

        res.json({
            success: true,
            data: dashboard
        });

    } catch (error) {

        next(error);

    }

};