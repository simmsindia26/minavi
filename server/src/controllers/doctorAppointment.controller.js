import doctorAppointmentService
    from "../services/doctorAppointment.service.js";


export const getAppointments = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorAppointmentService.getAppointments(
                req.doctor._id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};


export const startConsultation = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorAppointmentService.startConsultation(
                req.params.id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};


export const completeConsultation = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorAppointmentService.completeConsultation(
                req.params.id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};


export const postponeAppointment = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorAppointmentService.postponeAppointment(
                req.params.id,
                req.body
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};


export const cancelAppointment = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorAppointmentService.cancelAppointment(
                req.params.id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};


export const noShowAppointment = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorAppointmentService.noShowAppointment(
                req.params.id
            );

        res.json({
            success: true,
            data
        });

    } catch (err) {

        next(err);

    }

};
export const getAllAppointments = async (
    req,
    res,
    next
) => {

    try {

        const result =
            await doctorAppointmentService
                .getAllAppointments(
                    req.doctor._id
                );


        res.json({

            success: true,

            data: result

        });

    }

    catch (error) {

        next(error);

    }

};