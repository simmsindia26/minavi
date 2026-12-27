
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
    {
        medicineName: {
            type: String,
            required: true,
            trim: true
        },

        // Distinguishes remedies from mother tinctures
        type: {
            type: String,
            enum: ["REMEDY", "MOTHER_TINCTURE"],
            default: "REMEDY"
        },

        strength: {
            type: String,
            default: ""
        },

        dosage: {
            type: String,
            default: ""
        },

        frequency: {
            type: String,
            default: ""
        },

        duration: {
            type: String,
            default: ""
        },

        route: {
            type: String,
            default: "Oral"
        },

        foodTiming: {
            type: String,
            enum: [
                "Before Food",
                "After Food",
                "With Food",
                "Any Time"
            ],
            default: "After Food"
        },

        instructions: {
            type: String,
            default: ""
        }
    },
    { _id: false }
);

const prescriptionSchema = new mongoose.Schema(
    {
        prescriptionNo: {
            type: String,
            unique: true,
            required: true
        },

        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
            required: true
        },

        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: true
        },

        consultation: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Consultation",
            required: true
        },

        diagnosis: {
            type: [String],
            default: []
        },

        medicines: {
            type: [medicineSchema],
            default: []
        },

        advice: {
            type: String,
            default: ""
        },

        labTests: {
            type: [String],
            default: []
        },

        followUpDate: Date,

        notes: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: ["DRAFT", "FINALIZED"],
            default: "DRAFT"
        },

        finalizedAt: Date
    },
    { timestamps: true }
);

export default mongoose.model("Prescription", prescriptionSchema);
