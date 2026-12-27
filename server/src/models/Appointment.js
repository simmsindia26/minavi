import mongoose from "mongoose";


const appointmentSchema = new mongoose.Schema(

    {

        /* ==========================================
           Appointment Identity
        ========================================== */

        appointmentNumber: {

            type: String,

            required: true,

            unique: true,

            trim: true

        },


        tokenNumber: {

            type: Number,

            required: true

        },


        /* ==========================================
           Patient / Doctor
        ========================================== */

        patient: {

            type:
                mongoose.Schema.Types.ObjectId,

            ref: "Patient",

            required: true

        },


        doctor: {

            type:
                mongoose.Schema.Types.ObjectId,

            ref: "Doctor",

            required: true

        },


        department: {

            type: String,

            required: true

        },


        /* ==========================================
           Appointment Timing
        ========================================== */

        appointmentDate: {

            type: Date,

            required: true

        },


        appointmentTime: {

            type: String,

            required: true

        },


        slot: {

            type: String,

            required: true

        },


        /* ==========================================
           Consultation Type
        ========================================== */

        consultationType: {

            type: String,

            enum: [

                "NEW",

                "FOLLOW_UP",

                "ONLINE",

                "EMERGENCY"

            ],

            default: "NEW"

        },


        priority: {

            type: String,

            enum: [

                "NORMAL",

                "URGENT",

                "EMERGENCY"

            ],

            default: "NORMAL"

        },


        /* ==========================================
           Appointment Status
        ========================================== */

        status: {

            type: String,

            enum: [

                "BOOKED",

                "CONFIRMED",

                "CHECKED_IN",

                "WAITING",

                "IN_CONSULTATION",

                "COMPLETED",

                "POSTPONED",

                "RESCHEDULED",

                "CANCELLED",

                "NO_SHOW"

            ],

            default: "BOOKED"

        },


        /* ==========================================
           Booking Source
        ========================================== */

        source: {

            type: String,

            enum: [

                "RECEPTION",

                "PATIENT",

                "DOCTOR",

                "WALK_IN"

            ],

            default: "RECEPTION"

        },


        /* ==========================================
           PAYMENT
        ========================================== */

        /*
         * Final appointment fee.
         *
         * NEW appointment:
         * doctor.consultationFee
         *
         * FOLLOW_UP:
         * doctor.followUpFee
         */

        appointmentFee: {

            type: Number,

            required: true,

            default: 0

        },


        /*
         * Actual amount paid.
         *
         * Before payment:
         * 0
         *
         * After verification:
         * appointmentFee
         */

        paymentAmount: {

            type: Number,

            default: 0

        },


        /*
         * Unique short payment reference.
         *
         * Example:
         *
         * MV-482731
         *
         * Patient enters this code
         * in the UPI payment note/message.
         */

       paymentReference: {

    type: String,

    unique: true,

    default: null,

    trim: true

},

        /*
         * Manual payment method.
         */

        paymentMethod: {

            type: String,

            enum: [

                "UPI_MANUAL"

            ],

            default: "UPI_MANUAL"

        },


        /*
         * Payment verification status.
         */

        paymentStatus: {

            type: String,

            enum: [

                "PENDING",

                "PENDING_VERIFICATION",

                "PAID",

                "REJECTED",

                "PARTIAL",

                "REFUNDED"

            ],

            default: "PENDING"

        },

        paymentVerifiedAt: {

            type: Date,

            default: null

        },


        /*
         * Admin who verified payment.
         */

        paymentVerifiedBy: {

            type:
                mongoose.Schema.Types.ObjectId,

            ref: "User",

            default: null

        },


        /*
         * Reason if payment rejected.
         */

        paymentRejectionReason: {

            type: String,

            default: ""

        },


        /* ==========================================
           Notes
        ========================================== */

        reason: {

            type: String,

            default: ""

        },


        remarks: {

            type: String,

            default: ""

        },


        /* ==========================================
           Consultation Tracking
        ========================================== */

        checkedInAt: Date,


        consultationStartedAt: Date,


        consultationCompletedAt: Date,


        /* ==========================================
           Cancellation
        ========================================== */

        cancelledAt: Date,


        cancelledBy: {

            type: String,

            enum: [

                "PATIENT",

                "DOCTOR",

                "RECEPTION"

            ]

        },


        cancellationReason: {

            type: String,

            default: ""

        },


        /* ==========================================
           Postponement
        ========================================== */

        postponedFrom: Date,


        postponedReason: {

            type: String,

            default: ""

        },


        /* ==========================================
           Rescheduling
        ========================================== */

        rescheduledFrom: Date,


        rescheduledReason: {

            type: String,

            default: ""

        },


        /* ==========================================
           Created By
        ========================================== */

        createdBy: {

            type:
                mongoose.Schema.Types.ObjectId,

            ref: "User"

        },


        /* ==========================================
           Active
        ========================================== */

        isActive: {

            type: Boolean,

            default: true

        }

    },

    {

        timestamps: true

    }

);


/* ==========================================
   INDEXES
========================================== */


/*
 * Doctor daily appointments
 */

appointmentSchema.index({

    doctor: 1,

    appointmentDate: 1,

    appointmentTime: 1

});


/*
 * Patient appointments
 */

appointmentSchema.index({

    patient: 1

});


/*
 * Appointment date
 */

appointmentSchema.index({

    appointmentDate: 1

});


/*
 * Payment verification
 */

appointmentSchema.index({

    paymentStatus: 1

});


/*
 * Payment reference lookup
 */

appointmentSchema.index({

    paymentReference: 1

});


/* ==========================================
   MODEL
========================================== */

export default mongoose.model(

    "Appointment",

    appointmentSchema

);