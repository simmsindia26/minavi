import jwt from "jsonwebtoken";
import Doctor from "../models/Doctor.js";

const login = async ({ doctorId, password }) => {

    const doctor = await Doctor.findOne({
        doctorId
    });

    if (!doctor) {

        throw new Error("Invalid Doctor ID");

    }

    if (!doctor.hasLogin) {

        throw new Error("Login not enabled");

    }

    if (!doctor.isActive) {

        throw new Error("Doctor account disabled");

    }

    const match = await doctor.comparePassword(
        password
    );

    if (!match) {

        throw new Error("Invalid Password");

    }

    doctor.lastLogin = new Date();

    await doctor.save();

    const token = jwt.sign(

        {
            id: doctor._id,
            role: "doctor"
        },

        process.env.JWT_SECRET,

        {
            expiresIn: "7d"
        }

    );

    return {

        token,

        mustChangePassword:
            doctor.mustChangePassword,

        doctor

    };

};

const changePassword = async (

    doctorId,

    currentPassword,

    password

) => {

    const doctor = await Doctor.findById(
        doctorId
    );

    if (!doctor) {

        throw new Error(
            "Doctor not found"
        );

    }

    const match =
        await doctor.comparePassword(
            currentPassword
        );

    if (!match) {

        throw new Error(
            "Current password is incorrect"
        );

    }

    doctor.password = password;

    doctor.mustChangePassword = false;

    await doctor.save();

    return doctor;

};

export default {

    login,

    changePassword

};