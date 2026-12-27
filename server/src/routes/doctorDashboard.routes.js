import express from "express";

import * as controller from "../controllers/doctorDashboard.controller.js";

import {

    verifyDoctor

} from "../middleware/auth.middleware.js";

const router = express.Router();

router.get(

    "/",

    verifyDoctor,

    controller.dashboard

);

export default router;