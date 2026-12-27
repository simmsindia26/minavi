import doctorPatientService
    from "../services/doctorPatient.service.js";


/* ==========================================
   GET PATIENT
========================================== */

export const getPatient = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorPatientService.getPatient(
                req.params.id,
                req.doctor._id
            );

        res.json({

            success: true,

            data

        });

    } catch (error) {

        next(error);

    }

};


/* ==========================================
   GET APPOINTMENTS
========================================== */

export const getAppointments = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorPatientService.getAppointments(
                req.params.id,
                req.doctor._id
            );

        res.json({

            success: true,

            data

        });

    } catch (error) {

        next(error);

    }

};


/* ==========================================
   GET CONSULTATIONS
========================================== */

export const getConsultations = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorPatientService.getConsultations(
                req.params.id,
                req.doctor._id
            );

        res.json({

            success: true,

            data

        });

    } catch (error) {

        next(error);

    }

};


/* ==========================================
   GET PRESCRIPTIONS
========================================== */

export const getPrescriptions = async (
    req,
    res,
    next
) => {

    try {

        const data =
            await doctorPatientService.getPrescriptions(
                req.params.id,
                req.doctor._id
            );

        res.json({

            success: true,

            data

        });

    } catch (error) {

        next(error);

    }

};