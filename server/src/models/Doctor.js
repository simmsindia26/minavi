import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/* =====================================
   Doctor Schema
===================================== */

const doctorSchema = new mongoose.Schema(
    {
        /* =====================================
           Doctor ID
        ===================================== */

        doctorId: {
            type: String,
            unique: true,
            required: true
        },

        /* =====================================
           Personal Details
        ===================================== */

        firstName: {
            type: String,
            required: true,
            trim: true
        },

        lastName: {
            type: String,
            default: ""
        },

        gender: {
            type: String,
            enum: [
                "Male",
                "Female",
                "Other"
            ],
            required: true
        },

        dob: Date,

        mobile: {
            type: String,
            required: true,
            unique: true
        },

        email: {
            type: String,
            trim: true,
            lowercase: true,
            default: ""
        },

        address: {
            type: String,
            default: ""
        },

        city: {
            type: String,
            default: ""
        },

        state: {
            type: String,
            default: ""
        },

        pincode: {
            type: String,
            default: ""
        },

        photo: {
            type: String,
            default: ""
        },

        /* =====================================
           Professional Details
        ===================================== */

        qualification: {
            type: String,
            required: true
        },

        specialization: {
            type: String,
            required: true
        },

        department: {
            type: String,
            required: true
        },

        registrationNumber: {
            type: String,
            required: true,
            unique: true
        },

        experience: {
            type: Number,
            default: 0
        },

        consultationFee: {
            type: Number,
            default: 0
        },
        followUpFee: {
    type: Number,
    default: 0
},

        biography: {
            type: String,
            default: ""
        },

        languages: [
            {
                type: String
            }
        ],

        /* =====================================
           Availability
        ===================================== */

        consultationStatus: {

            type: String,

            enum: [

                "AVAILABLE",
                "BUSY",
                "OFFLINE",
                "ON_LEAVE"

            ],

            default: "AVAILABLE"

        },

        acceptAppointments: {

            type: Boolean,

            default: true

        },

        /* =====================================
           Weekly Availability
        ===================================== */

        availableDays: [

            {
                type: String,
                enum: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                    "Sunday"
                ]
            }

        ],

        startTime: {
            type: String,
            default: "09:00"
        },

        endTime: {
            type: String,
            default: "17:00"
        },

        slotDuration: {
            type: Number,
            default: 15
        },

        maxPatientsPerDay: {
            type: Number,
            default: 40
        },

        /* =====================================
           Login
        ===================================== */

        password: {
            type: String,
            default: null
        },

        hasLogin: {
            type: Boolean,
            default: false
        },

        mustChangePassword: {
            type: Boolean,
            default: false
        },

        lastLogin: {
            type: Date,
            default: null
        },

        /* =====================================
           Status
        ===================================== */

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

/* =====================================
   Hash Password
===================================== */

doctorSchema.pre("save", async function () {

    if (!this.isModified("password") || !this.password) {
        return;
    }

    this.password = await bcrypt.hash(
        this.password,
        10
    );

});
/* =====================================
   Compare Password
===================================== */

doctorSchema.methods.comparePassword = async function (password) {

    return await bcrypt.compare(
        password,
        this.password
    );

};

export default mongoose.model(
    "Doctor",
    doctorSchema
);