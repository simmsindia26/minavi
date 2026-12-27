import express from "express";

import * as controller from "../controllers/doctorAuth.controller.js";

import {
    verifyDoctor
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
    "/login",
    controller.login
);

router.patch(
    "/change-password",
    verifyDoctor,
    controller.changePassword
);

export default router;