
import mongoose from "mongoose";

import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";
import Consultation from "../models/Consultation.js";
import Prescription from "../models/Prescription.js";

const TIMEZONE_OFFSET = 330; // India: UTC +05:30

/* =========================================================
   DATE HELPERS - INDIA TIME
========================================================= */

const getISTDate = (date = new Date()) => {
    const utc = date.getTime() + date.getTimezoneOffset() * 60000;
    return new Date(utc + TIMEZONE_OFFSET * 60000);
};

const getISTRange = (period = "week", from, to) => {
    const now = getISTDate();

    let start;
    let end;

    if (period === "custom") {
        if (!from || !to) {
            throw new Error("Valid from and to dates are required.");
        }

        const parseDate = (value, endOfDay = false) => {
            const date = new Date(`${value}T00:00:00+05:30`);

            if (Number.isNaN(date.getTime())) {
                throw new Error("Invalid custom date.");
            }

            if (endOfDay) {
                date.setTime(date.getTime() + 86399999);
            }

            return date;
        };

        start = parseDate(from);
        end = parseDate(to, true);

        if (start > end) {
            throw new Error("Start date cannot be after end date.");
        }

        return { start, end };
    }

    const year = now.getUTCFullYear();
    const month = now.getUTCMonth();
    const day = now.getUTCDate();

    const makeISTDate = (y, m, d, last = false) => {
        const value = last
            ? new Date(Date.UTC(y, m, d, 23, 59, 59, 999))
            : new Date(Date.UTC(y, m, d, 0, 0, 0, 0));

        return new Date(value.getTime() - TIMEZONE_OFFSET * 60000);
    };

    end = makeISTDate(year, month, day, true);

    if (period === "day") {
        start = makeISTDate(year, month, day);
    } else if (period === "week") {
        const weekday = new Date(Date.UTC(year, month, day)).getUTCDay();
        const mondayOffset = weekday === 0 ? 6 : weekday - 1;

        start = makeISTDate(year, month, day - mondayOffset);
    } else if (period === "month") {
        start = makeISTDate(year, month, 1);
    } else {
        throw new Error("Invalid analytics period.");
    }

    return { start, end };
};

const getPreviousRange = ({ start, end }) => {
    const duration = end.getTime() - start.getTime() + 1;

    return {
        start: new Date(start.getTime() - duration),
        end: new Date(start.getTime() - 1)
    };
};

const getTopResults = (model, pipeline, limit = 10) =>
    model.aggregate([
        ...pipeline,
        { $limit: limit }
    ]);

/* =========================================================
   DOCTOR DASHBOARD
========================================================= */

const dashboard = async (doctorId, options = {}) => {
    const id = new mongoose.Types.ObjectId(String(doctorId));

    const period = options.period || "week";

    const range = getISTRange(
        period,
        options.from,
        options.to
    );

    const previousRange = getPreviousRange(range);

    const todayRange = getISTRange("day");

    const appointmentBase = {
        doctor: id,
        isActive: { $ne: false }
    };

    const consultationBase = {
        doctor: id,
        isActive: { $ne: false }
    };

    const [
        doctor,
        todayAppointments,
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

        Doctor.findById(id).select("-password"),

        Appointment.countDocuments({
            ...appointmentBase,
            appointmentDate: {
                $gte: todayRange.start,
                $lte: todayRange.end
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
                $gte: todayRange.start,
                $lte: todayRange.end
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

        // Appointment activity trend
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
                            timezone: "Asia/Kolkata"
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

        // Chief complaints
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
                        $ifNull: [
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

        // Mind rubrics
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

        // Rubric categories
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

        // Prescribed remedies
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

        // Remedy potency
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

        // Follow-up analytics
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
                                { $gte: ["$followUp", todayRange.start] },
                                1,
                                0
                            ]
                        }
                    },
                    overdue: {
                        $sum: {
                            $cond: [
                                { $lt: ["$followUp", todayRange.start] },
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

        // Unique patients within selected period
        Consultation.aggregate([
            {
                $match: {
                    ...consultationBase,
                    consultationDate: {
                        $gte: range.start,
                        $lte: range.end
                    },
                    patient: { $ne: null }
                }
            },
            {
                $group: {
                    _id: "$patient",
                    consultations: { $sum: 1 }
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

    if (!doctor) {
        throw new Error("Doctor not found.");
    }

    // Today's queue
    const queue = await Appointment.find({
        ...appointmentBase,
        appointmentDate: {
            $gte: todayRange.start,
            $lte: todayRange.end
        }
    })
        .populate(
            "patient",
            "patientId firstName lastName gender age"
        )
        .sort({ tokenNumber: 1 });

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

        // Preserve dashboard statistics
        statistics: {
            appointments: todayAppointments,
            waiting,
            consultation,
            completed,
            totalConsultations
        },

        queue,

        // Analytics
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

/* =========================================================
   GET DOCTOR PROFILE
========================================================= */

const getProfile = async (doctorId) => {
    const doctor = await Doctor.findById(doctorId)
        .select("-password");

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    return doctor;
};

/* =========================================================
   UPDATE DOCTOR PROFILE
========================================================= */

const updateProfile = async (doctorId, data) => {
    const allowedFields = [
        "firstName",
        "lastName",
        "mobile",
        "email",
        "specialization",
        "department",
        "qualification",
        "experience",
        "gender",
        "dob",
        "address",
        "city",
        "state",
        "pincode",
        "bio"
    ];

    const updateData = {};

    for (const field of allowedFields) {
        if (data[field] !== undefined) {
            updateData[field] = data[field];
        }
    }

    const doctor = await Doctor.findByIdAndUpdate(
        doctorId,
        { $set: updateData },
        {
            new: true,
            runValidators: true
        }
    ).select("-password");

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    return doctor;
};

/* =========================================================
   UPDATE DOCTOR SCHEDULE
========================================================= */

const updateSchedule = async (doctorId, data) => {
    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    if (data.schedule !== undefined) {
        doctor.schedule = data.schedule;
    }

    if (data.acceptAppointments !== undefined) {
        doctor.acceptAppointments = data.acceptAppointments;
    }

    await doctor.save();

    return doctor;
};

/* =========================================================
   DOCTOR CONSULTATION HISTORY
========================================================= */

const history = async (doctorId) => {
    const consultations = await Consultation.find({
        doctor: doctorId,
        isActive: true,
        status: "COMPLETED"
    })
        .populate(
            "patient",
            "patientId firstName lastName mobile age gender bloodGroup"
        )
        .populate(
            "appointment",
            "appointmentNumber tokenNumber appointmentDate appointmentTime consultationType priority status"
        )
        .sort({ createdAt: -1 });

    if (!consultations.length) {
        return [];
    }

    const consultationIds = consultations.map(
        item => item._id
    );

    const prescriptions = await Prescription.find({
        consultation: { $in: consultationIds },
        doctor: doctorId
    })
        .select(
            "_id prescriptionNo consultation diagnosis medicines advice labTests followUpDate notes createdAt"
        )
        .lean();

    const prescriptionMap = new Map();

    for (const prescription of prescriptions) {
        if (prescription.consultation) {
            prescriptionMap.set(
                prescription.consultation.toString(),
                prescription
            );
        }
    }

    return consultations.map(consultation => ({
        ...consultation.toObject(),
        prescription:
            prescriptionMap.get(consultation._id.toString()) || null
    }));
};

/* =========================================================
   EXPORT
========================================================= */

export default {
    dashboard,
    getProfile,
    updateProfile,
    updateSchedule,
    history
};
