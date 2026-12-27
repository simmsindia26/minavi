import DoctorSchedule from "../models/DoctorSchedule.js";

const create = (data) =>
    DoctorSchedule.create(data);

const findAll = () =>
    DoctorSchedule.find()
        .populate("doctor");

const findById = (id) =>
    DoctorSchedule.findById(id)
        .populate("doctor");

const findByDoctor = (doctorId) =>
    DoctorSchedule.find({
        doctor: doctorId
    });

const findByDoctorAndDay = (
    doctorId,
    day
) =>
    DoctorSchedule.findOne({
        doctor: doctorId,
        day
    });

const update = (id, data) =>
    DoctorSchedule.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );

const updateByDoctorAndDay = (
    doctorId,
    day,
    data
) =>
    DoctorSchedule.findOneAndUpdate(
        {
            doctor: doctorId,
            day
        },
        data,
        {
            new: true,
            upsert: true
        }
    );

const remove = (id) =>
    DoctorSchedule.findByIdAndDelete(id);

export default {

    create,

    findAll,

    findById,

    findByDoctor,

    findByDoctorAndDay,

    update,

    updateByDoctorAndDay,

    remove

};