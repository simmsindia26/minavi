import jwt from "jsonwebtoken";

import repository from "../repositories/patient.repository.js";

import generatePatientId from "../utils/generatePatientId.js";


/* ==========================================
   Register
========================================== */

const register = async (data) => {

    const mobile =
        await repository.findByMobile(
            data.mobile
        );

    if (mobile) {

        throw new Error(
            "Mobile number already registered"
        );

    }


    if (data.email) {

        const email =
            await repository.findByEmail(
                data.email
            );

        if (email) {

            throw new Error(
                "Email already registered"
            );

        }

    }


    const patient =
        await repository.create({

            patientId:
                await generatePatientId(),

            firstName:
                data.firstName,

            lastName:
                data.lastName,

            gender:
                data.gender,

            dob:
                data.dob,

            mobile:
                data.mobile,

            email:
                data.email || "",

            password:
                data.password,

            hasLogin: true,

            mustChangePassword: true,

            isActive: true

        });


    const token =
        jwt.sign(

            {
                id: patient._id,
                role: "PATIENT"
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );


    return {

        token,

        patient: {

            _id:
                patient._id,

            patientId:
                patient.patientId,

            firstName:
                patient.firstName,

            lastName:
                patient.lastName,

            gender:
                patient.gender,

            dob:
                patient.dob,

            mobile:
                patient.mobile,

            email:
                patient.email,

            hasLogin:
                patient.hasLogin

        },

        mustChangePassword:
            patient.mustChangePassword,

        credentials: {

            patientId:
                patient.patientId,

            password:
                data.password

        }

    };

};


/* ==========================================
   Login
========================================== */

const login = async (
    patientId,
    password
) => {

const patient =
    await repository.findByPatientId(
        patientId,
        true
    );

    if (!patient) {

        throw new Error(
            "Invalid Patient ID"
        );

    }


    if (!patient.hasLogin) {

        throw new Error(
            "Patient login is disabled"
        );

    }


    if (!patient.isActive) {

        throw new Error(
            "Patient account disabled"
        );

    }


    if (!patient.password) {

        throw new Error(
            "Patient password not created"
        );

    }


    const isMatch =
        await patient.comparePassword(
            password
        );


    if (!isMatch) {

        throw new Error(
            "Invalid Password"
        );

    }


    patient.lastLogin =
        new Date();

    await patient.save();


    const token =
        jwt.sign(

            {
                id: patient._id,
                role: "PATIENT"
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }

        );


    return {

        patient: {

            _id:
                patient._id,

            patientId:
                patient.patientId,

            firstName:
                patient.firstName,

            lastName:
                patient.lastName,

            mobile:
                patient.mobile,

            email:
                patient.email,

            hasLogin:
                patient.hasLogin

        },

        token,

        mustChangePassword:
            patient.mustChangePassword

    };

};


/* ==========================================
   Change Password
========================================== */

const changePassword = async (
    patientId,
    oldPassword,
    newPassword
) => {

    if (!oldPassword) {

        throw new Error(
            "Old password is required"
        );

    }


    if (!newPassword) {

        throw new Error(
            "New password is required"
        );

    }


    if (newPassword.length < 6) {

        throw new Error(
            "New password must be at least 6 characters"
        );

    }


const patient =
    await repository.findById(
        patientId,
        true
    );
    

    if (!patient) {

        throw new Error(
            "Patient not found"
        );

    }


    if (!patient.password) {

        throw new Error(
            "Patient password not configured"
        );

    }


    const isMatch =
        await patient.comparePassword(
            oldPassword
        );


    if (!isMatch) {

        throw new Error(
            "Old password incorrect"
        );

    }


    patient.password =
        newPassword;

    patient.mustChangePassword =
        false;


    await patient.save();


    return {

        success: true

    };

};


export default {

    register,

    login,

    changePassword

};