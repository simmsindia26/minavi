import repository
    from "../repositories/patientAppointment.repository.js";

import doctorDateScheduleRepository
    from "../repositories/doctorDateSchedule.repository.js";

import Prescription
    from "../models/Prescription.js";

import Doctor
    from "../models/Doctor.js";

    import Appointment from "../models/Appointment.js";


/* ==========================================
   Get Doctors
========================================== */

const getDoctors = async () => {

    const doctors =
        await repository.getDoctors();

    return doctors;

};


/* ==========================================
   Patient Appointments
========================================== */

const getAppointments = (patientId) =>
    repository.appointments(patientId);


/* ==========================================
   Convert HH:mm → Minutes
========================================== */

const toMinutes = (time) => {

    const [
        hours,
        minutes
    ] = time.split(":").map(Number);

    return (
        hours * 60 +
        minutes
    );

};


/* ==========================================
   Convert Minutes → HH:mm
========================================== */

const toTime = (minutes) => {

    const hours =
        Math.floor(minutes / 60);

    const mins =
        minutes % 60;

    return (
        String(hours).padStart(2, "0") +
        ":" +
        String(mins).padStart(2, "0")
    );

};


/* ==========================================
   Generate Appointment Number
========================================== */

const generateAppointmentNumber = () => {

    const now = new Date();

    const year =
        String(
            now.getFullYear()
        ).slice(-2);

    const month =
        String(
            now.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            now.getDate()
        ).padStart(2, "0");

    const random =
        Math.floor(
            100000 +
            Math.random() * 900000
        );

    return `APT-${year}${month}${day}-${random}`;

};


/* ==========================================
   Generate Daily Token Number
========================================== */

const generateTokenNumber = async (
    doctorId,
    date
) => {

    const appointments =
        await repository.doctorAppointments(
            doctorId,
            date
        );


    if (
        !appointments ||
        appointments.length === 0
    ) {

        return 1;

    }


    const tokenNumbers =
        appointments

            .map(
                appointment =>
                    Number(
                        appointment.tokenNumber
                    )
            )

            .filter(
                number =>
                    Number.isFinite(number)
            );


    if (
        tokenNumbers.length === 0
    ) {

        return 1;

    }


    return (
        Math.max(
            ...tokenNumbers
        ) + 1
    );

};


/* ==========================================
   Generate Available Slots
========================================== */

const availableSlots = async (
    doctorId,
    date
) => {

    if (
        !doctorId ||
        !date
    ) {

        return [];

    }


    /* ======================================
       Get Date-wise Schedule
    ====================================== */

    const schedule =
        await doctorDateScheduleRepository
            .findByDoctorAndDate(
                doctorId,
                date
            );


    if (!schedule) {

        return [];

    }


    /* ======================================
       Doctor Not Working
    ====================================== */

    if (!schedule.isWorking) {

        return [];

    }


    /* ======================================
       No Sessions
    ====================================== */

    if (
        !schedule.sessions ||
        schedule.sessions.length === 0
    ) {

        return [];

    }


    /* ======================================
       Generate Slots
    ====================================== */

    const slots = [];


    const slotDuration =
        Number(
            schedule.slotDuration || 15
        );


    for (
        const session
        of schedule.sessions
    ) {

        const start =
            toMinutes(
                session.startTime
            );


        const end =
            toMinutes(
                session.endTime
            );


        if (
            start >= end
        ) {

            continue;

        }


        for (

            let current = start;

            current + slotDuration <= end;

            current += slotDuration

        ) {

            slots.push(
                toTime(current)
            );

        }

    }


    /* ======================================
       Get Booked Appointments
    ====================================== */

    const booked =
        await repository.doctorAppointments(
            doctorId,
            date
        );


    const bookedSlots =
        booked.map(
            appointment =>
                appointment.appointmentTime
        );


    /* ======================================
       Remove Booked Slots
    ====================================== */

    return slots.filter(
        slot =>
            !bookedSlots.includes(slot)
    );

};


/* ==========================================
   Book Appointment
========================================== */

const bookAppointment = async (
    patientId,
    data
) => {

    /* ======================================
       Validate Request
    ====================================== */

    if (
        !data.doctor ||
        !data.appointmentDate ||
        !data.appointmentTime
    ) {

        throw new Error(
            "Doctor, date and time are required"
        );

    }


    /* ======================================
       GET DOCTOR
    ====================================== */

    const doctor =
        await Doctor.findById(
            data.doctor
        ).select(
            `
            doctorId
            firstName
            lastName
            department
            consultationFee
            followUpFee
            consultationStatus
            acceptAppointments
            isActive
            `
        );


    if (!doctor) {

        throw new Error(
            "Doctor not found"
        );

    }


    /* ======================================
       CHECK DOCTOR ACTIVE
    ====================================== */

    if (!doctor.isActive) {

        throw new Error(
            "Doctor is not active"
        );

    }


    /* ======================================
       CHECK APPOINTMENTS ACCEPTED
    ====================================== */

    if (
        doctor.acceptAppointments === false
    ) {

        throw new Error(
            "Doctor is currently not accepting appointments"
        );

    }


    /* ======================================
       CONSULTATION TYPE
    ====================================== */

    const consultationType =
        data.consultationType ||
        "NEW";


    /* ======================================
       CALCULATE APPOINTMENT FEE
    ====================================== */

    let appointmentFee = 0;


    if (
        consultationType ===
        "FOLLOW_UP"
    ) {

        appointmentFee =
            Number(
                doctor.followUpFee || 0
            );

    }

    else {

        appointmentFee =
            Number(
                doctor.consultationFee || 0
            );

    }


    /* ======================================
       VERIFY DATE SCHEDULE
    ====================================== */

    const schedule =
        await doctorDateScheduleRepository
            .findByDoctorAndDate(
                data.doctor,
                data.appointmentDate
            );


    if (!schedule) {

        throw new Error(
            "Doctor is not available on this date"
        );

    }


    /* ======================================
       CHECK WORKING STATUS
    ====================================== */

    if (!schedule.isWorking) {

        throw new Error(
            "Doctor is unavailable on this date"
        );

    }


    /* ======================================
       CHECK SELECTED SLOT
    ====================================== */

    const slots =
        await availableSlots(
            data.doctor,
            data.appointmentDate
        );


    if (
        !slots.includes(
            data.appointmentTime
        )
    ) {

        throw new Error(
            "Selected appointment slot is no longer available"
        );

    }


    /* ======================================
       GENERATE APPOINTMENT NUMBER
    ====================================== */

    const appointmentNumber =
        generateAppointmentNumber();


    /* ======================================
       GENERATE DAILY TOKEN
    ====================================== */

    const tokenNumber =
        await generateTokenNumber(
            data.doctor,
            data.appointmentDate
        );


    /* ======================================
       CREATE APPOINTMENT
    ====================================== */

    const appointment =
        await repository.createAppointment({

            appointmentNumber,

            tokenNumber,

            patient:
                patientId,

            doctor:
                data.doctor,

            department:
                data.department ||
                doctor.department ||
                schedule.department ||
                "General",

            appointmentDate:
                data.appointmentDate,

            appointmentTime:
                data.appointmentTime,

            slot:
                data.appointmentTime,

            consultationType,

            /*
             * Fee is calculated on the server.
             *
             * NEW       → consultationFee
             * FOLLOW_UP → followUpFee
             */

            appointmentFee,

            priority:
                data.priority ||
                "NORMAL",

            status:
                "BOOKED",

            source:
                "PATIENT",

            paymentStatus:
                "PENDING",

            reason:
                data.reason ||
                "",

            remarks:
                data.remarks ||
                ""

        });


    return appointment;

};

/* =========================================================
   PATIENT CONSULTATIONS
========================================================= */

const getConsultations = async (
    patientId
) => {

    return Appointment.find({

        patient: patientId,

        isActive: true,

        status: "COMPLETED"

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

        appointmentDate: -1,

        appointmentTime: -1

    });

};
/* ==========================================
   Patient Prescriptions
========================================== */

const getPrescriptions = async (
    patientId
) => {

    return Prescription.find({

        patient:
            patientId

    })

    /*
     * Patient should receive only
     * the medicines field.
     */

    .select(
        "medicines"
    )

    .sort({

        createdAt: -1

    });

};

/* ==========================================
   Submit Manual UPI Payment
========================================== */

const submitPayment = async (
    appointmentId,
    patientId,
    data
) => {

    const appointment =
        await Appointment.findOne({

            _id: appointmentId,

            patient: patientId,

            isActive: true

        });


    if (!appointment) {

        throw new Error(
            "Appointment not found"
        );

    }


    if (
        appointment.paymentStatus ===
        "PAID"
    ) {

        throw new Error(
            "Payment already verified"
        );

    }


    if (
        appointment.paymentStatus ===
        "PENDING_VERIFICATION"
    ) {

        throw new Error(
            "Payment already submitted for verification"
        );

    }


    if (
        !data.utr ||
        !data.utr.trim()
    ) {

        throw new Error(
            "UTR / Transaction ID is required"
        );

    }


    appointment.paymentUtr =
        data.utr.trim();


    appointment.paymentStatus =
        "PENDING_VERIFICATION";


    await appointment.save();


    return appointment;

};
/* ==========================================
   Cancel Appointment
========================================== */

const cancelAppointment = (
    id
) =>
    repository.deleteAppointment(
        id
    );


/* ==========================================
   Export
========================================== */

export default {

    getDoctors,

    getAppointments,

    availableSlots,

    bookAppointment,

    cancelAppointment,

    getPrescriptions,
    
    submitPayment,

    getConsultations

};