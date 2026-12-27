import jwt from "jsonwebtoken";

import User from "../models/User.js";
import Patient from "../models/Patient.js";
import Doctor from "../models/Doctor.js";


/* =========================================================
   VERIFY STAFF TOKEN
========================================================= */

export const verifyStaff = async (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization;


        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {

            return res.status(401).json({

                success: false,

                message:
                    "Access denied. Token missing."

            });

        }


        const token =
            authHeader.split(" ")[1];


        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        const user =
            await User.findById(
                decoded.id
            ).select("-password");


        if (!user) {

            return res.status(401).json({

                success: false,

                message:
                    "User not found."

            });

        }


        if (!user.isActive) {

            return res.status(403).json({

                success: false,

                message:
                    "Account is inactive."

            });

        }


        req.user = user;

        next();

    }

    catch (error) {

        console.error(
            "VERIFY STAFF ERROR:",
            error.message
        );


        return res.status(401).json({

            success: false,

            message:
                "Invalid or expired token."

        });

    }

};


/* =========================================================
   VERIFY PATIENT TOKEN
========================================================= */

export const verifyPatient = async (
    req,
    res,
    next
) => {

    try {

        const authHeader =
            req.headers.authorization;


        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {

            return res.status(401).json({

                success: false,

                message:
                    "Patient token missing."

            });

        }


        const token =
            authHeader.split(" ")[1];


        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        if (
            decoded.role !== "PATIENT"
        ) {

            return res.status(403).json({

                success: false,

                message:
                    "Patient access required."

            });

        }


        const patient =
            await Patient.findById(
                decoded.id
            ).select("-password");


        if (!patient) {

            return res.status(401).json({

                success: false,

                message:
                    "Patient not found."

            });

        }


        if (!patient.isActive) {

            return res.status(403).json({

                success: false,

                message:
                    "Patient account is inactive."

            });

        }


        if (!patient.hasLogin) {

            return res.status(403).json({

                success: false,

                message:
                    "Patient login is disabled."

            });

        }


        req.patient = patient;

        next();

    }

    catch (error) {

        console.error(
            "PATIENT AUTH ERROR:",
            error.message
        );


        return res.status(401).json({

            success: false,

            message:
                "Invalid or expired patient token."

        });

    }

};


/* =========================================================
   VERIFY DOCTOR TOKEN
========================================================= */

/* =========================================================
   VERIFY DOCTOR TOKEN
========================================================= */

export const verifyDoctor = async (
    req,
    res,
    next
) => {

    try {

        const authHeader =
            req.headers.authorization;


        /* ==========================================
           TOKEN CHECK
        ========================================== */

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {

            return res.status(401).json({

                success: false,

                message:
                    "Doctor token missing."

            });

        }


        const token =
            authHeader.split(" ")[1];


        /* ==========================================
           VERIFY JWT
        ========================================== */

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        console.log(
            "DOCTOR JWT:",
            decoded
        );


        /* ==========================================
           FIND DOCTOR
           
           IMPORTANT:
           We identify the doctor using decoded.id.
           
           Doctor model does NOT need a role field.
        ========================================== */

        if (!decoded.id) {

            return res.status(401).json({

                success: false,

                message:
                    "Invalid doctor token."

            });

        }


        const doctor =
            await Doctor.findById(
                decoded.id
            ).select("-password");


        /* ==========================================
           DOCTOR NOT FOUND
        ========================================== */

        if (!doctor) {

            console.log(
                "Doctor not found:",
                decoded.id
            );

            return res.status(401).json({

                success: false,

                message:
                    "Doctor not found."

            });

        }


        /* ==========================================
           ACCOUNT STATUS
        ========================================== */

        if (!doctor.isActive) {

            return res.status(403).json({

                success: false,

                message:
                    "Doctor account is disabled."

            });

        }


        /* ==========================================
           ATTACH DOCTOR
        ========================================== */

        req.doctor =
            doctor;


        console.log(
            "DOCTOR VERIFIED:",
            doctor.doctorId,
            doctor.firstName,
            doctor.lastName
        );


        next();

    }

    catch (error) {

        console.error(
            "DOCTOR AUTH ERROR:",
            error.message
        );


        return res.status(401).json({

            success: false,

            message:
                "Invalid or expired doctor token."

        });

    }

};

/* =========================================================
   VERIFY STAFF OR DOCTOR
========================================================= */

/* =========================================================
   VERIFY STAFF OR DOCTOR
========================================================= */

export const verifyStaffOrDoctor = async (
    req,
    res,
    next
) => {

    try {

        const authHeader =
            req.headers.authorization;


        /* =================================================
           TOKEN CHECK
        ================================================= */

        if (
            !authHeader ||
            !authHeader.startsWith("Bearer ")
        ) {

            return res.status(401).json({

                success: false,

                message:
                    "Authentication required."

            });

        }


        const token =
            authHeader.split(" ")[1];


        /* =================================================
           VERIFY JWT
        ================================================= */

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        console.log(
            "STAFF / DOCTOR JWT:",
            decoded
        );


        if (!decoded.id) {

            return res.status(401).json({

                success: false,

                message:
                    "Invalid authentication token."

            });

        }


        /* =================================================
           DOCTOR CHECK
           
           We check Doctor using decoded.id.

           This works even if the doctor JWT currently
           contains role: "ADMIN".
        ================================================= */

        const doctor =
            await Doctor.findById(
                decoded.id
            ).select("-password");


        if (doctor) {

            /* ==============================================
               DOCTOR ACCOUNT STATUS
            ============================================== */

            if (!doctor.isActive) {

                return res.status(403).json({

                    success: false,

                    message:
                        "Doctor account is disabled."

                });

            }


            /* ==============================================
               ATTACH DOCTOR
            ============================================== */

            req.doctor =
                doctor;


            console.log(
                "DOCTOR VERIFIED:",
                doctor.doctorId,
                doctor.firstName,
                doctor.lastName
            );


            return next();

        }


        /* =================================================
           STAFF CHECK
        ================================================= */

        const user =
            await User.findById(
                decoded.id
            ).select("-password");


        if (!user) {

            return res.status(401).json({

                success: false,

                message:
                    "User not found."

            });

        }


        /* =================================================
           STAFF ACCOUNT STATUS
        ================================================= */

        if (!user.isActive) {

            return res.status(403).json({

                success: false,

                message:
                    "Account is inactive."

            });

        }


        /* =================================================
           ATTACH STAFF USER
        ================================================= */

        req.user =
            user;


        console.log(
            "STAFF VERIFIED:",
            user._id,
            user.role
        );


        next();

    }

    catch (error) {

        console.error(
            "STAFF/DOCTOR AUTH ERROR:",
            error.message
        );


        return res.status(401).json({

            success: false,

            message:
                "Invalid or expired token."

        });

    }

};

/* =========================================================
   STAFF ROLE AUTHORIZATION
========================================================= */

export const authorize = (
    ...roles
) => {

    return (
        req,
        res,
        next
    ) => {

        if (!req.user) {

            return res.status(401).json({

                success: false,

                message:
                    "Unauthorized."

            });

        }


        if (
            !roles.includes(
                req.user.role
            )
        ) {

            return res.status(403).json({

                success: false,

                message:
                    "Permission denied."

            });

        }


        next();

    };

};