import service
    from "../services/doctorDateSchedule.service.js";


export const getSchedule = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await service.getSchedule(

                req.params.doctorId,

                req.query.date

            );

        res.json({

            success: true,

            data

        });

    }

    catch (error) {

        next(error);

    }

};


export const getSchedules = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await service.getSchedules(

                req.params.doctorId,

                req.query.from,

                req.query.to

            );

        res.json({

            success: true,

            data

        });

    }

    catch (error) {

        next(error);

    }

};


export const saveSchedule = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await service.saveSchedule(

                req.params.doctorId,

                req.body

            );

        res.json({

            success: true,

            message:
                "Date schedule saved successfully",

            data

        });

    }

    catch (error) {

        next(error);

    }

};


export const deleteSchedule = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await service.deleteSchedule(

                req.params.doctorId,

                req.body.date

            );

        res.json({

            success: true,

            message:
                "Date schedule removed",

            data

        });

    }

    catch (error) {

        next(error);

    }

};