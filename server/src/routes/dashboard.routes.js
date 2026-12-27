import express from "express";

import * as controller from "../controllers/dashboard.controller.js";

import {
    verifyStaff
} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get(
    "/",
    verifyStaff,
    controller.getDashboard
);

export default router;