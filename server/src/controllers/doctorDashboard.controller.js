
import doctorDashboardService from "../services/doctorDashboard.service.js";

export const dashboard = async (req, res, next) => {
  try {
    // Disable caching for dashboard responses
    res.set({
      "Cache-Control":
        "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
      "Surrogate-Control": "no-store",
    });

    const doctorId = req.doctor._id;

    const {
      period = "week",
      from,
      to,
    } = req.query;

    const allowedPeriods = ["day", "week", "month", "custom"];

    // Validate period
    if (!allowedPeriods.includes(period)) {
      return res.status(400).json({
        success: false,
        message: "Invalid dashboard period.",
      });
    }

    // Validate custom date range
    if (period === "custom") {
      if (!from || !to) {
        return res.status(400).json({
          success: false,
          message: "Start date and end date are required.",
        });
      }

      const fromDate = new Date(from);
      const toDate = new Date(to);

      if (
        Number.isNaN(fromDate.getTime()) ||
        Number.isNaN(toDate.getTime())
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid date format.",
        });
      }

      if (fromDate > toDate) {
        return res.status(400).json({
          success: false,
          message: "Start date cannot be after end date.",
        });
      }
    }

    // Fetch dashboard data
    const data = await doctorDashboardService.dashboard(
      doctorId,
      {
        period,
        from,
        to,
      }
    );

    return res.status(200).json({
      success: true,
      message: "Doctor dashboard fetched successfully.",
      data,
    });
  } catch (error) {
    console.error("DOCTOR DASHBOARD ERROR:", error);

    return next(error);
  }
};
