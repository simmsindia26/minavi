import express from "express";

import * as controller
    from "../controllers/doctorDateSchedule.controller.js";

const router =
    express.Router();


/*
    Get one doctor's schedule
    for one date
*/

router.get(

    "/:doctorId/date",

    controller.getSchedule

);


/*
    Get schedule for date range
*/

router.get(

    "/:doctorId",

    controller.getSchedules

);


/*
    Create / update date schedule
*/

router.put(

    "/:doctorId/date",

    controller.saveSchedule

);


/*
    Delete date schedule
*/

router.delete(

    "/:doctorId/date",

    controller.deleteSchedule

);


export default router;