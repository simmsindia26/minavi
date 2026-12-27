import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({

    startTime: {
        type: String,
        required: true
    },

    endTime: {
        type: String,
        required: true
    }

}, {
    _id: false
});

const doctorScheduleSchema = new mongoose.Schema({

    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor",
        required: true
    },

    day: {
        type: String,
        enum: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
        ],
        required: true
    },

    isWorking: {
        type: Boolean,
        default: true
    },

    sessions: [sessionSchema],

    slotDuration: {
        type: Number,
        default: 15
    },

    maxPatients: {
        type: Number,
        default: 40
    }

}, {

    timestamps: true

});

doctorScheduleSchema.index({
    doctor: 1,
    day: 1
}, {
    unique: true
});

export default mongoose.model(
    "DoctorSchedule",
    doctorScheduleSchema
);