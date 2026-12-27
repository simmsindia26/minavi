import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
    {
        startTime: {
            type: String,
            required: true
        },

        endTime: {
            type: String,
            required: true
        }
    },
    {
        _id: false
    }
);

const doctorDateScheduleSchema =
    new mongoose.Schema(
        {
            doctor: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Doctor",
                required: true
            },

            date: {
                type: Date,
                required: true
            },

            isWorking: {
                type: Boolean,
                default: true
            },

            sessions: {
                type: [sessionSchema],
                default: []
            },

            slotDuration: {
                type: Number,
                default: 15
            },

            maxPatients: {
                type: Number,
                default: 40
            },

            reason: {
                type: String,
                default: ""
            }
        },
        {
            timestamps: true
        }
    );

doctorDateScheduleSchema.index(
    {
        doctor: 1,
        date: 1
    },
    {
        unique: true
    }
);

export default mongoose.model(
    "DoctorDateSchedule",
    doctorDateScheduleSchema
);