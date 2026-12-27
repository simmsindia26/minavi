
import Appointment from "../models/Appointment.js";
import Consultation from "../models/Consultation.js";
import Doctor from "../models/Doctor.js";

const TIMEZONE = "Asia/Kolkata";

const getDateRange = (period = "week", from, to) => {
    const now = new Date();
    let start;
    let end;

    if (period === "custom") {
        start = new Date(from);
        end = new Date(to);

        if (
            !from ||
            !to ||
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime())
        ) {
            throw new Error("Valid from and to dates are required.");
        }

        start.setHours(0, 0, 0, 0);
        end.setHours(23, 59, 59, 999);

        if (start > end) {
            throw new Error("Start date cannot be after end date.");
        }

        return { start, end };
    }

    end = new Date(now);
    end.setHours(23, 59, 59, 999);

    start = new Date(now);
    start.setHours(0, 0, 0, 0);

    if (period === "day") {
        return { start, end };
    }

    if (period === "week") {
        const day = start.getDay();
        const mondayOffset = day === 0 ? 6 : day - 1;

        start.setDate(start.getDate() - mondayOffset);
        return { start, end };
    }

    if (period === "month") {
        start.setDate(1);
        return { start, end };
    }

    throw new Error("Invalid analytics period.");
};

const getPreviousRange = ({ start, end }) => {
    const duration = end.getTime() - start.getTime() + 1;

    return {
        start: new Date(start.getTime() - duration),
        end: new Date(start.getTime() - 1)
    };
};

const getTopResults = async (model, pipeline, limit = 10) => {
    return model.aggregate([
        ...pipeline,
        { $limit: limit }
    ]);
};

const dashboard = async (
    doctorId,
    options = {}
) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const period = options.period || "week";

    const range = getDateRange(
        period,
        options.from,
        options.to
    );

    const previousRange = getPreviousRange(range);

    const appointmentBase = {
        doctor: doctorId
    };

    const consultationBase = {
        doctor: doctorId,
        isActive: { $ne: false }
    };

    const [
        doctor,
        appointments,
        waiting,
        consultation,
        completed,
        totalConsultations,
        periodAppointments,
        previousAppointments,
        periodConsultations,
        previousConsultations,
        completedConsultations,
        draftConsultations,
        appointmentTrend,
        complaintAnalytics,
        diagnosisAnalytics,
        rubricAnalytics,
        rubricCategoryAnalytics,
        rubricIntensityAnalytics,
        remedyAnalytics,
        potencyAnalytics,
        tinctureAnalytics,
        followUpAnalytics,
        patientAnalytics
    ] = await Promise.all([

        Doctor.findById(doctorId),

        Appointment.countDocuments({
            ...appointmentBase,
            appointmentDate: {
                $gte: today,
                $lt: tomorrow
            }
        }),

        Appointment.countDocuments({
            ...appointmentBase,
            status: "WAITING"
        }),

        Appointment.countDocuments({
            ...appointmentBase,
            status: "IN_CONSULTATION"
        }),

        Appointment.countDocuments({
            ...appointmentBase,
            status: "COMPLETED",
            appointmentDate: {
                $gte: today,
                $lt: tomorrow
            }
        }),

        Consultation.countDocuments(consultationBase),

        Appointment.countDocuments({
            ...appointmentBase,
            appointmentDate: {
                $gte: range.start,
                $lte: range.end
            }
        }),

        Appointment.countDocuments({
            ...appointmentBase,
            appointmentDate: {
                $gte: previousRange.start,
                $lte: previousRange.end
            }
        }),

        Consultation.countDocuments({
            ...consultationBase,
            consultationDate: {
                $gte: range.start,
                $lte: range.end
            }
        }),

        Consultation.countDocuments({
            ...consultationBase,
            consultationDate: {
                $gte: previousRange.start,
                $lte: previousRange.end
            }
        }),

        Consultation.countDocuments({
            ...consultationBase,
            status: "COMPLETED",
            consultationDate: {
                $gte: range.start,
                $lte: range.end
            }
        }),

        Consultation.countDocuments({
            ...consultationBase,
            status: "DRAFT",
            consultationDate: {
                $gte: range.start,
                $lte: range.end
            }
        }),

        Appointment.aggregate([
            {
                $match: {
                    ...appointmentBase,
                    appointmentDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $dateToString: {
                            format: "%Y-%m-%d",
                            date: "$appointmentDate",
                            timezone: TIMEZONE
                        }
                    },
                    total: { $sum: 1 },
                    completed: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "COMPLETED"] },
                                1,
                                0
                            ]
                        }
                    },
                    waiting: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "WAITING"] },
                                1,
                                0
                            ]
                        }
                    },
                    inConsultation: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "IN_CONSULTATION"] },
                                1,
                                0
                            ]
                        }
                    },
                    cancelled: {
                        $sum: {
                            $cond: [
                                { $eq: ["$status", "CANCELLED"] },
                                1,
                                0
                            ]
                        }
                    }
                }
            },
            { $sort: { _id: 1 } }
        ]),

        // Most common chief complaints
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    },
                    "chiefComplaints.complaint": {
                        $nin: ["", null]
                    }
                }
            },
            {
                $group: {
                    _id: {
                        $trim: {
                            input: "$chiefComplaints.complaint"
                        }
                    },
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Diagnosis distribution
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            {
                $project: {
                    diagnosis: {
                        $cond: [
                            {
                                $ne: [
                                    "$chiefComplaints.diagnosisIfKnown",
                                    ""
                                ]
                            },
                            "$chiefComplaints.diagnosisIfKnown",
                            "$diagnosis"
                        ]
                    }
                }
            },
            {
                $match: {
                    diagnosis: { $nin: ["", null] }
                }
            },
            {
                $group: {
                    _id: "$diagnosis",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Most selected mind rubrics
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            { $unwind: "$mindRubrics" },
            {
                $project: {
                    rubric: {
                        $ifNull: [
                            "$mindRubrics.title",
                            "$mindRubrics.rubric"
                        ]
                    }
                }
            },
            {
                $match: {
                    rubric: { $nin: ["", null] }
                }
            },
            {
                $group: {
                    _id: "$rubric",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Rubric category distribution
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            { $unwind: "$mindRubrics" },
            {
                $match: {
                    "mindRubrics.category": {
                        $nin: ["", null]
                    }
                }
            },
            {
                $group: {
                    _id: "$mindRubrics.category",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Rubric intensity
        Consultation.aggregate([
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            { $unwind: "$mindRubrics" },
            {
                $match: {
                    "mindRubrics.intensity": {
                        $in: ["LOW", "MODERATE", "HIGH"]
                    }
                }
            },
            {
                $group: {
                    _id: "$mindRubrics.intensity",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Most prescribed remedies
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            { $unwind: "$remedies" },
            {
                $match: {
                    "remedies.name": { $nin: ["", null] }
                }
            },
            {
                $group: {
                    _id: "$remedies.name",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Potency distribution
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            { $unwind: "$remedies" },
            {
                $match: {
                    "remedies.potency": { $nin: ["", null] }
                }
            },
            {
                $group: {
                    _id: "$remedies.potency",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Mother tinctures
        getTopResults(Consultation, [
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            { $unwind: "$motherTinctures" },
            {
                $match: {
                    "motherTinctures.name": {
                        $nin: ["", null]
                    }
                }
            },
            {
                $group: {
                    _id: "$motherTinctures.name",
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]),

        // Follow-up analytics. Prefer remedyAnalysis date
        // when present, otherwise use the legacy followUpDate.
        Consultation.aggregate([
            {
                $match: consultationBase
            },
            {
                $project: {
                    followUp: {
                        $ifNull: [
                            "$remedyAnalysis.nextFollowUpDate",
                            "$followUpDate"
                        ]
                    }
                }
            },
            {
                $match: {
                    followUp: { $ne: null }
                }
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    upcoming: {
                        $sum: {
                            $cond: [
                                { $gte: ["$followUp", today] },
                                1,
                                0
                            ]
                        }
                    },
                    overdue: {
                        $sum: {
                            $cond: [
                                { $lt: ["$followUp", today] },
                                1,
                                0
                            ]
                        }
                    },
                    inSelectedPeriod: {
                        $sum: {
                            $cond: [
                                {
                                    $and: [
                                        { $gte: ["$followUp", range.start] },
                                        { $lte: ["$followUp", range.end] }
                                    ]
                                },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]),

        // Unique patients and new/returning patient trends
        Consultation.aggregate([
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    }
                }
            },
            {
                $group: {
                    _id: "$patient",
                    consultations: { $sum: 1 },
                    firstConsultation: {
                        $min: "$consultationDate"
                    }
                }
            },
            {
                $group: {
                    _id: null,
                    uniquePatients: { $sum: 1 },
                    returningPatients: {
                        $sum: {
                            $cond: [
                                { $gt: ["$consultations", 1] },
                                1,
                                0
                            ]
                        }
                    },
                    newPatients: {
                        $sum: {
                            $cond: [
                                { $eq: ["$consultations", 1] },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ])

    ]);

    const queue = await Appointment.find({
        doctor: doctorId,
        appointmentDate: {
            $gte: today,
            $lt: tomorrow
        }
    })
        .populate(
            "patient",
            "patientId firstName lastName gender age"
        )
        .sort({
            tokenNumber: 1
        });

    const followUps = followUpAnalytics[0] || {
        total: 0,
        upcoming: 0,
        overdue: 0,
        inSelectedPeriod: 0
    };

    const patients = patientAnalytics[0] || {
        uniquePatients: 0,
        returningPatients: 0,
        newPatients: 0
    };

    const percentageChange = (current, previous) => {
        if (!previous) {
            return current > 0 ? 100 : 0;
        }

        return Number(
            (((current - previous) / previous) * 100).toFixed(1)
        );
    };

    return {
        doctor,

        // Existing dashboard statistics preserved
        statistics: {
            appointments,
            waiting,
            consultation,
            completed,
            totalConsultations
        },

        queue,

        // New analytics
        analytics: {
            selectedPeriod: period,

            dateRange: {
                from: range.start,
                to: range.end
            },

            overview: {
                appointments: periodAppointments,
                consultations: periodConsultations,
                completedConsultations,
                draftConsultations,
                previousAppointments,
                previousConsultations,

                appointmentChange: percentageChange(
                    periodAppointments,
                    previousAppointments
                ),

                consultationChange: percentageChange(
                    periodConsultations,
                    previousConsultations
                )
            },

            appointmentTrend,

            patients,

            clinical: {
                complaints: complaintAnalytics,
                diagnoses: diagnosisAnalytics,
                mindRubrics: rubricAnalytics,
                rubricCategories: rubricCategoryAnalytics,
                rubricIntensity: rubricIntensityAnalytics,
                remedies: remedyAnalytics,
                potencies: potencyAnalytics,
                motherTinctures: tinctureAnalytics
            },

            followUps
        }
    };
};

export default {
    dashboard
};
