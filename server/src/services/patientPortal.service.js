import Appointment from "../models/Appointment.js";
import Consultation from "../models/Consultation.js";


/* =========================================================
   PATIENT DASHBOARD
========================================================= */

const dashboard = async (
    patientId
) => {

    /* =====================================================
       ALL APPOINTMENTS
    ===================================================== */

    const appointments =
        await Appointment.find({

            patient: patientId,

            isActive: true

        })

        .populate(
            "doctor",
            `
            doctorId
            firstName
            lastName
            specialization
            department
            consultationFee
            `
        )

        .sort({

            appointmentDate: 1,

            appointmentTime: 1

        });


    /* =====================================================
       ALL CONSULTATIONS
    ===================================================== */

    const consultations =
        await Consultation.find({

            patient: patientId,

            isActive: true

        })

        .populate(
            "doctor",
            `
            doctorId
            firstName
            lastName
            specialization
            department
            `
        )

        .sort({

            createdAt: -1

        });


    /* =====================================================
       CURRENT DATE
    ===================================================== */

    const today =
        new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );


    /* =====================================================
       NEXT FOLLOW-UP
    ===================================================== */

    const followUpConsultations =
        consultations

            .filter(
                consultation => {

                    if (
                        consultation.status !==
                        "COMPLETED"
                    ) {

                        return false;

                    }


                    if (
                        !consultation.followUpDate
                    ) {

                        return false;

                    }


                    const followUp =
                        new Date(
                            consultation.followUpDate
                        );

                    followUp.setHours(
                        0,
                        0,
                        0,
                        0
                    );


                    return (
                        followUp >= today
                    );

                }
            )

            .sort(
                (
                    first,
                    second
                ) => {

                    return (
                        new Date(
                            first.followUpDate
                        ).getTime()
                        -
                        new Date(
                            second.followUpDate
                        ).getTime()
                    );

                }
            );


    const nextFollowUp =
        followUpConsultations.length > 0
            ? followUpConsultations[0]
            : null;


    /* =====================================================
       UPCOMING APPOINTMENT
    ===================================================== */

    const upcomingAppointments =
        appointments

            .filter(
                appointment => {

                    if (
                        !appointment.isActive
                    ) {

                        return false;

                    }


                    if (
                        appointment.status ===
                        "CANCELLED"
                    ) {

                        return false;

                    }


                    if (
                        appointment.status ===
                        "COMPLETED"
                    ) {

                        return false;

                    }


                    if (
                        appointment.status ===
                        "NO_SHOW"
                    ) {

                        return false;

                    }


                    const date =
                        new Date(
                            appointment.appointmentDate
                        );

                    date.setHours(
                        0,
                        0,
                        0,
                        0
                    );


                    return (
                        date >= today
                    );

                }
            );


    const upcomingAppointment =
        upcomingAppointments.length > 0
            ? upcomingAppointments[0]
            : null;


    /* =====================================================
       RETURN DASHBOARD
    ===================================================== */

    return {

        /* -----------------------------------------------
           Statistics
        ----------------------------------------------- */

        stats: {

            appointments:
                appointments.length,

            consultations:
                consultations.length

        },


        /* -----------------------------------------------
           Upcoming Appointment
        ----------------------------------------------- */

        upcomingAppointment,


        /* -----------------------------------------------
           Next Follow-up
        ----------------------------------------------- */

        nextFollowUp:
            nextFollowUp
                ? {

                    _id:
                        nextFollowUp._id,

                    followUpDate:
                        nextFollowUp.followUpDate,

                    consultationNumber:
                        nextFollowUp.consultationNumber,

                    doctor:
                        nextFollowUp.doctor

                }
                : null

    };

};


export default {

    dashboard

};