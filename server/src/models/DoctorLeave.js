import mongoose from "mongoose";

const doctorLeaveSchema = new mongoose.Schema({

    doctor: {

        type: mongoose.Schema.Types.ObjectId,

        ref: "Doctor",

        required: true

    },

    fromDate: Date,

    toDate: Date,

    reason: String,

    status: {

        type: String,

        enum: [

            "APPROVED",

            "PENDING",

            "REJECTED"

        ],

        default: "APPROVED"

    }

}, {

    timestamps: true

});

export default mongoose.model(
    "DoctorLeave",
    doctorLeaveSchema
);