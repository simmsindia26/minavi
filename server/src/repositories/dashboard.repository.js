import Patient from "../models/Patient.js";
import Appointment from "../models/Appointment.js";
import Consultation from "../models/Consultation.js";
import Billing from "../models/Billing.js";

const getDashboard = async () => {

    const today = new Date();

    const start = new Date(today.setHours(0, 0, 0, 0));

    const end = new Date(today.setHours(23, 59, 59, 999));

    const [
        totalPatients,
        todayPatients,
        todayAppointments,
        todayConsultations,
        todayRevenue,
        waitingPatients,
        completedConsultations
    ] = await Promise.all([

        Patient.countDocuments(),

        Patient.countDocuments({
            createdAt: {
                $gte: start,
                $lte: end
            }
        }),

        Appointment.countDocuments({
            appointmentDate: {
                $gte: start,
                $lte: end
            }
        }),

        Consultation.countDocuments({
            createdAt: {
                $gte: start,
                $lte: end
            }
        }),

        Billing.aggregate([
            {
                $match: {
                    createdAt: {
                        $gte: start,
                        $lte: end
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$total"
                    }
                }
            }
        ]),

        Appointment.countDocuments({
            status: "Booked"
        }),

        Consultation.countDocuments({
            status: "Completed"
        })

    ]);

    return {

        totalPatients,

        todayPatients,

        todayAppointments,

        todayConsultations,

        todayRevenue:
            todayRevenue.length > 0
                ? todayRevenue[0].total
                : 0,

        waitingPatients,

        completedConsultations

    };

};

export default {
    getDashboard
};