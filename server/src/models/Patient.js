import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const patientSchema = new mongoose.Schema(
    {
        /* ============================
           Patient ID
        ============================ */

        patientId: {
            type: String,
            unique: true,
            required: true,
            trim: true
        },

        /* ============================
           Personal Details
        ============================ */

        firstName: {
            type: String,
            required: true,
            trim: true
        },

        lastName: {
            type: String,
            default: "",
            trim: true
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

        dob: {
            type: Date
        },

        age: {
            type: Number,
            min: 0
        },

        bloodGroup: {
            type: String,
            default: ""
        },

        occupation: {
            type: String,
            default: ""
        },

        maritalStatus: {
            type: String,
            enum: [
                "Single",
                "Married",
                "Divorced",
                "Widowed"
            ],
            default: "Single"
        },

        /* ============================
           Medical History
           Patient-level information
        ============================ */

        medicalHistory: {

            allergies: {
                type: [String],
                default: []
            },

            chronicDiseases: {
                type: [String],
                default: []
            },

            previousSurgeries: {
                type: [String],
                default: []
            },

            currentMedications: {
                type: [String],
                default: []
            },

            familyHistory: {
                type: String,
                default: ""
            },

            notes: {
                type: String,
                default: ""
            }

        },

        /* ============================
           Contact Details
        ============================ */

        mobile: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        email: {
            type: String,
            lowercase: true,
            trim: true,
            unique: true,
            sparse: true,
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

        /* ============================
           Emergency Contact
        ============================ */

        emergencyContactName: {
            type: String,
            default: ""
        },

        emergencyContactNumber: {
            type: String,
            default: ""
        },

        emergencyRelation: {
            type: String,
            default: ""
        },

        /* ============================
           Patient Portal Login
        ============================ */

        password: {
            type: String,
            default: null,
            select: false
        },

        hasLogin: {
            type: Boolean,
            default: false
        },

        mustChangePassword: {
            type: Boolean,
            default: false
        },

        isVerified: {
            type: Boolean,
            default: true
        },

        lastLogin: {
            type: Date,
            default: null
        },

        /* ============================
           Status
        ============================ */

        isActive: {
            type: Boolean,
            default: true
        }

    },
    {
        timestamps: true
    }
);


/* ============================
   Hash Password
============================ */

patientSchema.pre("save", async function () {

    if (!this.password) return;

    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(
        this.password,
        10
    );

});


/* ============================
   Compare Password
============================ */

patientSchema.methods.comparePassword = function (
    password
) {

    if (!this.password) {
        return false;
    }

    return bcrypt.compare(
        password,
        this.password
    );

};


export default mongoose.model(
    "Patient",
    patientSchema
);