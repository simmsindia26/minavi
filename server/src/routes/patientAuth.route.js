import express from "express";

import * as controller from "../controllers/patientAuth.controller.js";

import {
    verifyPatient
} from "../middleware/auth.middleware.js";

const router = express.Router();
router.post(

    "/register",

    controller.register

);
router.post(
    "/login",
    controller.login
);

router.patch(
    "/change-password",
    verifyPatient,
    controller.changePassword
);

export default router;