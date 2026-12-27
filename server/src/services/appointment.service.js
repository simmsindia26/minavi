import repository
    from "../repositories/appointment.repository.js";

import slotService
    from "./slot.service.js";

import Doctor
    from "../models/Doctor.js";

import Appointment
    from "../models/Appointment.js";


/* =========================================================
   APPOINTMENT NUMBER
========================================================= */

const generateAppointmentNumber = async () => {

    const total =
        await repository.count();


    return `APT${String(
        total + 1
    ).padStart(5, "0")}`;

};


/* =========================================================
   TOKEN NUMBER
========================================================= */

const generateToken = async (
    doctor,
    appointmentDate
) => {

    const appointments =
        await repository.doctorAppointments(

            doctor,

            appointmentDate

        );


    return (
        appointments.length + 1
    );

};


/* =========================================================
   PAYMENT REFERENCE

   Example:

   MV-482731

   This is generated automatically for every
   new appointment.

   It is used by the patient as the UPI
   payment note / message.
========================================================= */

const generatePaymentReference = async () => {

    let reference;

    let exists = true;

    while (exists) {

        const number =
            Math.floor(
                100000 +
                Math.random() * 900000
            );

        reference =
            `MV-${number}`;

        const appointment =
            await Appointment.findOne({
                paymentReference:
                    reference
            });

        exists =
            !!appointment;
    }

    return reference;
};

/* =========================================================
   CREATE APPOINTMENT
========================================================= */

const createAppointment = async (
    data
) => {


    /* =====================================================
       GET DOCTOR
    ===================================================== */

    const doctor =
        await Doctor.findById(
            data.doctor
        );


    if (!doctor) {

        throw new Error(
            "Doctor not found"
        );

    }


    /* =====================================================
       CHECK DOCTOR ACTIVE
    ===================================================== */

    if (
        !doctor.isActive
    ) {

        throw new Error(
            "Doctor is not active"
        );

    }


    /* =====================================================
       CHECK APPOINTMENTS
    ===================================================== */

    if (
        !doctor.acceptAppointments
    ) {

        throw new Error(
            "Doctor is not accepting appointments"
        );

    }


    /* =====================================================
       DETERMINE APPOINTMENT FEE
       
       NEW:
       doctor.consultationFee

       FOLLOW_UP:
       doctor.followUpFee
    ===================================================== */

    let appointmentFee = 0;


    if (
        data.consultationType ===
        "FOLLOW_UP"
    ) {

        appointmentFee =
            doctor.followUpFee || 0;

    }

    else {

        appointmentFee =
            doctor.consultationFee || 0;

    }


    /* =====================================================
       GENERATE SLOTS
    ===================================================== */

    const slots =
        await slotService.generateSlots(

            data.doctor,

            data.appointmentDate

        );


    /* =====================================================
       FIND REQUESTED SLOT
    ===================================================== */

    const slot =
        slots.find(

            s =>
                s.time ===
                data.appointmentTime

        );


    if (!slot) {

        throw new Error(
            "Invalid Slot"
        );

    }


    /* =====================================================
       CHECK SLOT
    ===================================================== */

    if (!slot.available) {

        throw new Error(
            "Slot already booked"
        );

    }


    /* =====================================================
       APPOINTMENT NUMBER
    ===================================================== */

    data.appointmentNumber =
        await generateAppointmentNumber();


    /* =====================================================
       TOKEN NUMBER
    ===================================================== */

    data.tokenNumber =
        await generateToken(

            data.doctor,

            data.appointmentDate

        );


    /* =====================================================
       SLOT
    ===================================================== */

    data.slot =
        data.appointmentTime;


    /* =====================================================
       APPOINTMENT FEE
    ===================================================== */

    data.appointmentFee =
        appointmentFee;


    /* =====================================================
       PAYMENT REFERENCE

       Example:

       MV-482731
    ===================================================== */

    data.paymentReference =
        await generatePaymentReference();


    /* =====================================================
       PAYMENT STATUS
    ===================================================== */

    if (
        !data.paymentStatus
    ) {

        data.paymentStatus =
            "PENDING";

    }


    /* =====================================================
       PAYMENT AMOUNT

       Initially nothing has been paid.
    ===================================================== */

    if (
        data.paymentAmount ===
        undefined
    ) {

        data.paymentAmount =
            0;

    }


    /* =====================================================
       PAYMENT METHOD
       
       Manual UPI payment
    ===================================================== */

    if (
        !data.paymentMethod
    ) {

        data.paymentMethod =
            "UPI_MANUAL";

    }


    /* =====================================================
       CREATE APPOINTMENT
    ===================================================== */

    return repository.create(
        data
    );

};


/* =========================================================
   GET ALL
========================================================= */

const getAppointments = () =>
    repository.findAll();


/* =========================================================
   GET ONE
========================================================= */

const getAppointment = (
    id
) =>
    repository.findById(
        id
    );


/* =========================================================
   UPDATE
========================================================= */

const updateAppointment = (
    id,
    data
) =>
    repository.update(
        id,
        data
    );


/* =========================================================
   DELETE
========================================================= */

const deleteAppointment = (
    id
) =>
    repository.remove(
        id
    );


/* =========================================================
   TODAY'S APPOINTMENTS
========================================================= */

const todayAppointments = () => {

    const today =
        new Date();


    today.setHours(
        0,
        0,
        0,
        0
    );


    return repository.todayAppointments(
        today
    );

};


/* =========================================================
   DOCTOR APPOINTMENTS
========================================================= */

const doctorAppointments = (
    doctorId,
    date
) =>
    repository.doctorAppointments(

        doctorId,

        date

    );


/* =========================================================
   PATIENT APPOINTMENTS
========================================================= */

const patientAppointments = (
    patientId
) =>
    repository.patientAppointments(
        patientId
    );


/* =========================================================
   CALENDAR
========================================================= */

const calendar = (
    doctorId,
    start,
    end
) =>
    repository.calendar(

        doctorId,

        start,

        end

    );


/* =========================================================
   CHECK IN
========================================================= */

const checkIn = (
    id
) =>
    repository.checkIn(
        id
    );


/* =========================================================
   WAITING
========================================================= */

const waiting = (
    id
) =>
    repository.waiting(
        id
    );


/* =========================================================
   START CONSULTATION
========================================================= */

const startConsultation = (
    id
) =>
    repository.startConsultation(
        id
    );


/* =========================================================
   COMPLETE
========================================================= */

const complete = (
    id
) =>
    repository.complete(
        id
    );


/* =========================================================
   CANCEL
========================================================= */

const cancel = (
    id,
    cancelledBy,
    reason
) =>
    repository.cancel(

        id,

        cancelledBy,

        reason

    );


/* =========================================================
   POSTPONE
========================================================= */

const postpone = (
    id,
    date,
    time,
    reason
) =>
    repository.postpone(

        id,

        date,

        time,

        reason

    );


/* =========================================================
   RESCHEDULE
========================================================= */

const reschedule = (
    id,
    date,
    time,
    reason
) =>
    repository.reschedule(

        id,

        date,

        time,

        reason

    );


/* =========================================================
   QUEUE
========================================================= */

const queue = (
    doctorId,
    date
) =>
    repository.queue(

        doctorId,

        date

    );


/* =========================================================
   DASHBOARD
========================================================= */

const dashboard = async () => {

    return {

        total:
            await repository.count(),


        booked:
            await repository.count({

                status:
                    "BOOKED"

            }),


        waiting:
            await repository.count({

                status:
                    "WAITING"

            }),


        consultation:
            await repository.count({

                status:
                    "IN_CONSULTATION"

            }),


        completed:
            await repository.count({

                status:
                    "COMPLETED"

            }),


        cancelled:
            await repository.count({

                status:
                    "CANCELLED"

            })

    };

};

/* =========================================================
   VERIFY PAYMENT
========================================================= */

const verifyPayment = async (
    id,
    paymentStatus,
    paymentAmount
) => {

    const allowedStatuses = [
        "PENDING",
        "PAID",
        "PARTIAL",
        "REFUNDED"
    ];


    if (
        !allowedStatuses.includes(
            paymentStatus
        )
    ) {

        throw new Error(
            "Invalid payment status"
        );

    }


    const appointment =
        await repository.updatePayment(

            id,

            {

                paymentStatus,

                ...(paymentAmount !== undefined
                    ? {
                        paymentAmount:
                            Number(
                                paymentAmount
                            )
                    }
                    : {})

            }

        );


    if (!appointment) {

        throw new Error(
            "Appointment not found"
        );

    }


    return appointment;

};

/* =========================================================
   EXPORT
========================================================= */

export default {

    createAppointment,

    getAppointments,

    getAppointment,

    updateAppointment,

    deleteAppointment,

    todayAppointments,

    doctorAppointments,

    patientAppointments,

    calendar,

    checkIn,

    waiting,

    startConsultation,

    complete,

    cancel,

    postpone,

    reschedule,

    queue,

    dashboard,

    generatePaymentReference,

    verifyPayment

};