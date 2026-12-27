import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Clock,
    IndianRupee,
    UserRound,
    Stethoscope,
    CreditCard,
    CheckCircle2
} from "lucide-react";

import api from "../../api/axios";


/* =========================================================
   TYPES
========================================================= */

interface Patient {

    _id: string;

    patientId: string;

    firstName: string;

    lastName: string;

}


interface Doctor {

    _id: string;

    doctorId: string;

    firstName: string;

    lastName: string;

    department: string;

    specialization?: string;

    consultationFee: number;

    followUpFee?: number;

}


interface Slot {

    time: string;

    available: boolean;

}


interface AppointmentForm {

    patient: string;

    doctor: string;

    appointmentDate: string;

    appointmentTime: string;

    consultationType:
        | "NEW"
        | "FOLLOW_UP"
        | "ONLINE"
        | "EMERGENCY";

    priority:
        | "NORMAL"
        | "URGENT"
        | "EMERGENCY";

    reason: string;

}


interface AppointmentResponse {

    _id: string;

    appointmentNumber?: string;

    tokenNumber?: number;

    appointmentFee?: number;

    paymentAmount?: number;

    paymentReference?: string;

    paymentStatus?: string;

    appointmentDate?: string;

    appointmentTime?: string;

}


/* =========================================================
   COMPONENT
========================================================= */

const AddAppointment = () => {

    const navigate =
        useNavigate();


    const {

        register,

        handleSubmit,

        watch,

        setValue,

        formState: {
            isSubmitting
        }

    } = useForm<AppointmentForm>({

        defaultValues: {

            consultationType:
                "NEW",

            priority:
                "NORMAL",

            reason:
                "",

            patient:
                "",

            doctor:
                "",

            appointmentDate:
                "",

            appointmentTime:
                ""

        }

    });


    /* =====================================================
       STATE
    ===================================================== */

    const [
        patients,
        setPatients
    ] = useState<Patient[]>([]);


    const [
        doctors,
        setDoctors
    ] = useState<Doctor[]>([]);


    const [
        slots,
        setSlots
    ] = useState<Slot[]>([]);


    const [
        selectedSlot,
        setSelectedSlot
    ] = useState("");


    const [
        loadingPatients,
        setLoadingPatients
    ] = useState(true);


    const [
        loadingDoctors,
        setLoadingDoctors
    ] = useState(true);


    const [
        loadingSlots,
        setLoadingSlots
    ] = useState(false);


    const [
        bookedAppointment,
        setBookedAppointment
    ] = useState<AppointmentResponse | null>(
        null
    );


    /* =====================================================
       WATCH
    ===================================================== */

    const doctorId =
        watch("doctor");


    const date =
        watch("appointmentDate");


    const consultationType =
        watch("consultationType");


    /* =====================================================
       SELECTED DOCTOR
    ===================================================== */

    const selectedDoctor =
        doctors.find(
            doctor =>
                doctor._id ===
                doctorId
        );


    /* =====================================================
       APPOINTMENT FEE
    ===================================================== */

    const appointmentFee =

        consultationType ===
        "FOLLOW_UP"

            ? Number(
                selectedDoctor?.followUpFee ||
                0
            )

            : Number(
                selectedDoctor?.consultationFee ||
                0
            );


    /* =====================================================
       INITIAL DATA
    ===================================================== */

    useEffect(() => {

        loadPatients();

        loadDoctors();

    }, []);


    /* =====================================================
       LOAD SLOTS
    ===================================================== */

    useEffect(() => {

        setSelectedSlot("");

        setValue(
            "appointmentTime",
            ""
        );


        if (
            doctorId &&
            date
        ) {

            loadSlots();

        }

        else {

            setSlots([]);

        }

    }, [
        doctorId,
        date,
        setValue
    ]);


    /* =====================================================
       LOAD PATIENTS
    ===================================================== */

    const loadPatients = async () => {

        try {

            setLoadingPatients(
                true
            );


            const res =
                await api.get(
                    "/patients"
                );


            setPatients(
                res.data.data || []
            );

        }

        catch (error) {

            console.error(
                "Patients error:",
                error
            );


            toast.error(
                "Unable to load patients"
            );

        }

        finally {

            setLoadingPatients(
                false
            );

        }

    };


    /* =====================================================
       LOAD DOCTORS
    ===================================================== */

    const loadDoctors = async () => {

        try {

            setLoadingDoctors(
                true
            );


            const res =
                await api.get(
                    "/doctors/dropdown"
                );


            setDoctors(
                res.data.data || []
            );

        }

        catch (error) {

            console.error(
                "Doctors error:",
                error
            );


            toast.error(
                "Unable to load doctors"
            );

        }

        finally {

            setLoadingDoctors(
                false
            );

        }

    };


    /* =====================================================
       LOAD SLOTS
    ===================================================== */

    const loadSlots = async () => {

        try {

            setLoadingSlots(
                true
            );


            const res =
                await api.get(

                    `/slots/${doctorId}?date=${date}`

                );


            setSlots(
                res.data.data || []
            );

        }

        catch (error) {

            console.error(
                "Slots error:",
                error
            );


            setSlots([]);

            toast.error(
                "Unable to load slots"
            );

        }

        finally {

            setLoadingSlots(
                false
            );

        }

    };


    /* =====================================================
       SELECT SLOT
    ===================================================== */

    const selectSlot = (
        time: string
    ) => {

        setSelectedSlot(
            time
        );


        setValue(
            "appointmentTime",
            time,
            {
                shouldValidate:
                    true
            }
        );

    };


    /* =====================================================
       SUBMIT
    ===================================================== */

    const onSubmit = async (
        data: AppointmentForm
    ) => {

        try {

            if (
                !data.patient
            ) {

                toast.error(
                    "Please select a patient"
                );

                return;

            }


            if (
                !data.doctor
            ) {

                toast.error(
                    "Please select a doctor"
                );

                return;

            }


            if (
                !data.appointmentDate
            ) {

                toast.error(
                    "Please select appointment date"
                );

                return;

            }


            if (
                !data.appointmentTime
            ) {

                toast.error(
                    "Please select an appointment slot"
                );

                return;

            }


            if (
                !selectedDoctor
            ) {

                toast.error(
                    "Doctor information not found"
                );

                return;

            }


            /* ==========================================
               DEPARTMENT
               
               Always taken from selected doctor.
            ========================================== */

            const department =
                selectedDoctor.department;


            if (
                !department
            ) {

                toast.error(
                    "Doctor department is not configured"
                );

                return;

            }


            /* ==========================================
               CREATE APPOINTMENT
            ========================================== */

            const payload = {

                patient:
                    data.patient,

                doctor:
                    data.doctor,

                department:
                    department,

                appointmentDate:
                    data.appointmentDate,

                appointmentTime:
                    data.appointmentTime,

                consultationType:
                    data.consultationType,

                priority:
                    data.priority,

                reason:
                    data.reason || "",

                appointmentFee:
                    appointmentFee,

                paymentAmount:
                    0,

                paymentStatus:
                    "PENDING",

                paymentMethod:
                    "UPI_MANUAL",

                source:
                    "RECEPTION"

            };


            console.log(
                "BOOK APPOINTMENT:",
                payload
            );


            const res =
                await api.post(
                    "/appointments",
                    payload
                );


            const appointment =
                res.data.data;


            setBookedAppointment(
                appointment
            );


            toast.success(
                "Appointment booked successfully"
            );

        }

        catch (err: any) {

            console.error(
                "Booking error:",
                err
            );


            toast.error(

                err.response?.data?.message ||

                "Booking failed"

            );

        }

    };


    /* =====================================================
       AFTER BOOKING
    ===================================================== */

    if (
        bookedAppointment
    ) {

        return (

            <div className="
                max-w-3xl
                mx-auto
            ">

                <div className="
                    bg-white
                    rounded-2xl
                    shadow-sm
                    border
                    p-8
                ">

                    <div className="
                        text-center
                        mb-8
                    ">

                        <div className="
                            w-16
                            h-16
                            mx-auto
                            rounded-full
                            bg-green-100
                            text-green-600
                            flex
                            items-center
                            justify-center
                        ">

                            <CheckCircle2
                                size={34}
                            />

                        </div>


                        <h2 className="
                            text-2xl
                            font-bold
                            text-gray-900
                            mt-4
                        ">

                            Appointment Booked

                        </h2>


                        <p className="
                            text-gray-500
                            mt-1
                        ">

                            Payment is currently
                            pending.

                        </p>

                    </div>


                    <div className="
                        grid
                        sm:grid-cols-2
                        gap-4
                        mb-6
                    ">

                        <InfoBox

                            label="Appointment Number"

                            value={
                                bookedAppointment
                                    .appointmentNumber ||
                                "—"
                            }

                        />


                        <InfoBox

                            label="Token Number"

                            value={
                                bookedAppointment
                                    .tokenNumber ??
                                "—"
                            }

                        />


                        <InfoBox

                            label="Date"

                            value={

                                bookedAppointment
                                    .appointmentDate

                                    ? new Date(
                                        bookedAppointment
                                            .appointmentDate
                                    ).toLocaleDateString(
                                        "en-IN"
                                    )

                                    : "—"

                            }

                        />


                        <InfoBox

                            label="Time"

                            value={
                                bookedAppointment
                                    .appointmentTime ||
                                "—"
                            }

                        />

                    </div>


                    {/* =====================================
                       PAYMENT
                    ===================================== */}

                    <div className="
                        border
                        border-yellow-200
                        bg-yellow-50
                        rounded-xl
                        p-5
                    ">

                        <div className="
                            flex
                            items-start
                            gap-3
                        ">

                            <CreditCard
                                className="
                                    text-yellow-600
                                    mt-1
                                "
                                size={22}
                            />


                            <div>

                                <h3 className="
                                    font-semibold
                                    text-yellow-900
                                ">

                                    Payment Pending

                                </h3>


                                <p className="
                                    text-sm
                                    text-yellow-800
                                    mt-1
                                ">

                                    Use the payment code
                                    below in the UPI
                                    payment message.

                                </p>

                            </div>

                        </div>


                        <div className="
                            mt-5
                            grid
                            sm:grid-cols-2
                            gap-4
                        ">

                            <div className="
                                bg-white
                                rounded-lg
                                p-4
                            ">

                                <p className="
                                    text-xs
                                    text-gray-500
                                ">

                                    Amount

                                </p>


                                <p className="
                                    text-2xl
                                    font-bold
                                    text-gray-900
                                    mt-1
                                ">

                                    ₹
                                    {
                                        Number(
                                            bookedAppointment
                                                .appointmentFee ||
                                            appointmentFee
                                        ).toLocaleString(
                                            "en-IN"
                                        )
                                    }

                                </p>

                            </div>


                            <div className="
                                bg-white
                                rounded-lg
                                p-4
                            ">

                                <p className="
                                    text-xs
                                    text-gray-500
                                ">

                                    Payment Code

                                </p>


                                <p className="
                                    text-xl
                                    font-bold
                                    text-blue-600
                                    mt-1
                                    tracking-wider
                                ">

                                    {
                                        bookedAppointment
                                            .paymentReference ||
                                        "—"
                                    }

                                </p>


                                <p className="
                                    text-xs
                                    text-gray-500
                                    mt-1
                                ">

                                    Enter this code in
                                    the UPI payment note.

                                </p>

                            </div>

                        </div>


                        <div className="
                            mt-4
                            text-sm
                            text-yellow-800
                            bg-yellow-100
                            rounded-lg
                            p-3
                        ">

                            Payment will be verified by
                            the admin.

                        </div>

                    </div>


                    <div className="
                        flex
                        flex-col
                        sm:flex-row
                        gap-3
                        mt-6
                    ">

                        <button

                            type="button"

                            onClick={() =>
                                navigate(
                                    "/payments"
                                )
                            }

                            className="
                                flex-1
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                py-3
                                rounded-xl
                                font-medium
                            "
                        >

                            Go to Payments

                        </button>


                        <button

                            type="button"

                            onClick={() =>
                                navigate(
                                    "/appointments"
                                )
                            }

                            className="
                                flex-1
                                border
                                border-gray-300
                                hover:bg-gray-50
                                text-gray-700
                                py-3
                                rounded-xl
                                font-medium
                            "
                        >

                            View Appointments

                        </button>

                    </div>

                </div>

            </div>

        );

    }


    /* =====================================================
       BOOKING FORM
    ===================================================== */

    return (

        <div className="
            max-w-5xl
            mx-auto
        ">

            <div className="
                bg-white
                rounded-2xl
                shadow-sm
                border
                p-6
                md:p-8
            ">

                <div className="
                    mb-8
                ">

                    <h2 className="
                        text-3xl
                        font-bold
                        text-gray-900
                    ">

                        Book Appointment

                    </h2>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        Create a new patient appointment

                    </p>

                </div>


                <form

                    onSubmit={
                        handleSubmit(
                            onSubmit
                        )
                    }

                    className="
                        space-y-7
                    "
                >

                    {/* =====================================
                       PATIENT + DOCTOR
                    ===================================== */}

                    <div className="
                        grid
                        md:grid-cols-2
                        gap-6
                    ">

                        <div>

                            <label className="
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-medium
                                text-gray-700
                            ">

                                <UserRound
                                    size={16}
                                />

                                Patient

                            </label>


                            <select

                                {...register(
                                    "patient",
                                    {
                                        required:
                                            true
                                    }
                                )}

                                disabled={
                                    loadingPatients
                                }

                                className="
                                    border
                                    rounded-xl
                                    w-full
                                    p-3
                                    mt-2
                                    bg-white
                                "
                            >

                                <option
                                    value=""
                                >

                                    {
                                        loadingPatients
                                            ? "Loading patients..."
                                            : "Select Patient"
                                    }

                                </option>


                                {
                                    patients.map(
                                        patient => (

                                            <option

                                                key={
                                                    patient._id
                                                }

                                                value={
                                                    patient._id
                                                }
                                            >

                                                {
                                                    patient.patientId
                                                }

                                                {" - "}

                                                {
                                                    patient.firstName
                                                }

                                                {" "}

                                                {
                                                    patient.lastName
                                                }

                                            </option>

                                        )
                                    )
                                }

                            </select>

                        </div>


                        <div>

                            <label className="
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-medium
                                text-gray-700
                            ">

                                <Stethoscope
                                    size={16}
                                />

                                Doctor

                            </label>


                            <select

                                {...register(
                                    "doctor",
                                    {
                                        required:
                                            true
                                    }
                                )}

                                disabled={
                                    loadingDoctors
                                }

                                className="
                                    border
                                    rounded-xl
                                    w-full
                                    p-3
                                    mt-2
                                    bg-white
                                "
                            >

                                <option
                                    value=""
                                >

                                    {
                                        loadingDoctors
                                            ? "Loading doctors..."
                                            : "Select Doctor"
                                    }

                                </option>


                                {
                                    doctors.map(
                                        doctor => (

                                            <option

                                                key={
                                                    doctor._id
                                                }

                                                value={
                                                    doctor._id
                                                }
                                            >

                                                Dr.{" "}

                                                {
                                                    doctor.firstName
                                                }

                                                {" "}

                                                {
                                                    doctor.lastName
                                                }

                                                {" - "}

                                                {
                                                    doctor.department
                                                }

                                            </option>

                                        )
                                    )
                                }

                            </select>

                        </div>

                    </div>


                    {/* =====================================
                       SHOW DEPARTMENT
                    ===================================== */}

                    {
                        selectedDoctor && (

                            <div className="
                                bg-gray-50
                                border
                                rounded-xl
                                px-4
                                py-3
                            ">

                                <p className="
                                    text-xs
                                    text-gray-500
                                ">

                                    Department

                                </p>


                                <p className="
                                    font-semibold
                                    text-gray-900
                                    mt-1
                                ">

                                    {
                                        selectedDoctor.department
                                    }

                                </p>

                            </div>

                        )
                    }


                    {/* =====================================
                       DATE + TYPE
                    ===================================== */}

                    <div className="
                        grid
                        md:grid-cols-2
                        gap-6
                    ">

                        <div>

                            <label className="
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-medium
                                text-gray-700
                            ">

                                <CalendarDays
                                    size={16}
                                />

                                Appointment Date

                            </label>


                            <input

                                type="date"

                                min={
                                    new Date()
                                        .toISOString()
                                        .split("T")[0]
                                }

                                {...register(
                                    "appointmentDate",
                                    {
                                        required:
                                            true
                                    }
                                )}

                                className="
                                    border
                                    rounded-xl
                                    w-full
                                    p-3
                                    mt-2
                                "

                            />

                        </div>


                        <div>

                            <label className="
                                text-sm
                                font-medium
                                text-gray-700
                            ">

                                Consultation Type

                            </label>


                            <select

                                {...register(
                                    "consultationType"
                                )}

                                className="
                                    border
                                    rounded-xl
                                    w-full
                                    p-3
                                    mt-2
                                "
                            >

                                <option
                                    value="NEW"
                                >

                                    New

                                </option>


                                <option
                                    value="FOLLOW_UP"
                                >

                                    Follow Up

                                </option>


                                <option
                                    value="ONLINE"
                                >

                                    Online

                                </option>


                                <option
                                    value="EMERGENCY"
                                >

                                    Emergency

                                </option>

                            </select>

                        </div>

                    </div>


                    {/* =====================================
                       FEE
                    ===================================== */}

                    {
                        selectedDoctor && (

                            <div className="
                                bg-blue-50
                                border
                                border-blue-100
                                rounded-xl
                                p-5
                            ">

                                <div className="
                                    flex
                                    items-center
                                    justify-between
                                ">

                                    <div>

                                        <p className="
                                            text-sm
                                            text-gray-500
                                        ">

                                            Consultation Fee

                                        </p>


                                        <p className="
                                            text-2xl
                                            font-bold
                                            text-gray-900
                                            mt-1
                                        ">

                                            ₹
                                            {
                                                appointmentFee.toLocaleString(
                                                    "en-IN"
                                                )
                                            }

                                        </p>


                                        <p className="
                                            text-xs
                                            text-gray-500
                                            mt-1
                                        ">

                                            {
                                                consultationType ===
                                                "FOLLOW_UP"

                                                    ? "Follow-up consultation fee"

                                                    : "New consultation fee"
                                            }

                                        </p>

                                    </div>


                                    <div className="
                                        w-12
                                        h-12
                                        rounded-xl
                                        bg-white
                                        flex
                                        items-center
                                        justify-center
                                        text-blue-600
                                    ">

                                        <IndianRupee
                                            size={22}
                                        />

                                    </div>

                                </div>

                            </div>

                        )
                    }


                    {/* =====================================
                       PRIORITY
                    ===================================== */}

                    <div>

                        <label className="
                            text-sm
                            font-medium
                            text-gray-700
                        ">

                            Priority

                        </label>


                        <select

                            {...register(
                                "priority"
                            )}

                            className="
                                border
                                rounded-xl
                                w-full
                                p-3
                                mt-2
                            "
                        >

                            <option
                                value="NORMAL"
                            >

                                Normal

                            </option>


                            <option
                                value="URGENT"
                            >

                                Urgent

                            </option>


                            <option
                                value="EMERGENCY"
                            >

                                Emergency

                            </option>

                        </select>

                    </div>


                    {/* =====================================
                       SLOTS
                    ===================================== */}

                    <div>

                        <label className="
                            flex
                            items-center
                            gap-2
                            text-sm
                            font-medium
                            text-gray-700
                        ">

                            <Clock
                                size={16}
                            />

                            Available Slots

                        </label>


                        {
                            !doctorId ||
                            !date

                                ? (

                                    <div className="
                                        mt-3
                                        p-5
                                        rounded-xl
                                        bg-gray-50
                                        text-gray-500
                                        text-sm
                                    ">

                                        Select a doctor and
                                        date to view available
                                        slots.

                                    </div>

                                )

                                : loadingSlots

                                    ? (

                                        <div className="
                                            mt-3
                                            p-5
                                            rounded-xl
                                            bg-gray-50
                                            text-gray-500
                                            text-sm
                                        ">

                                            Loading slots...

                                        </div>

                                    )

                                    : slots.length === 0

                                        ? (

                                            <div className="
                                                mt-3
                                                p-5
                                                rounded-xl
                                                bg-red-50
                                                text-red-600
                                                text-sm
                                            ">

                                                No available
                                                slots for this
                                                date.

                                            </div>

                                        )

                                        : (

                                            <div className="
                                                grid
                                                grid-cols-2
                                                sm:grid-cols-3
                                                md:grid-cols-5
                                                gap-3
                                                mt-4
                                            ">

                                                {
                                                    slots.map(
                                                        slot => (

                                                            <button

                                                                type="button"

                                                                key={
                                                                    slot.time
                                                                }

                                                                disabled={
                                                                    !slot.available
                                                                }

                                                                onClick={() =>
                                                                    slot.available &&
                                                                    selectSlot(
                                                                        slot.time
                                                                    )
                                                                }

                                                                className={`
                                                                    border
                                                                    rounded-xl
                                                                    py-3
                                                                    font-medium
                                                                    transition
                                                                    ${
                                                                        !slot.available

                                                                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"

                                                                            : selectedSlot === slot.time

                                                                                ? "bg-blue-600 text-white border-blue-600"

                                                                                : "bg-white text-gray-700 hover:border-blue-500 hover:text-blue-600"
                                                                    }
                                                                `}
                                                            >

                                                                {
                                                                    slot.time
                                                                }

                                                            </button>

                                                        )
                                                    )
                                                }

                                            </div>

                                        )
                        }


                        <input

                            type="hidden"

                            {...register(
                                "appointmentTime",
                                {
                                    required:
                                        true
                                }
                            )}

                        />

                    </div>


                    {/* =====================================
                       REASON
                    ===================================== */}

                    <div>

                        <label className="
                            text-sm
                            font-medium
                            text-gray-700
                        ">

                            Reason

                        </label>


                        <textarea

                            rows={4}

                            {...register(
                                "reason"
                            )}

                            placeholder="
                                Enter reason for appointment...
                            "

                            className="
                                border
                                rounded-xl
                                w-full
                                p-3
                                mt-2
                                resize-none
                            "

                        />

                    </div>


                    {/* =====================================
                       PAYMENT INFO
                    ===================================== */}

                    <div className="
                        bg-yellow-50
                        border
                        border-yellow-200
                        rounded-xl
                        p-4
                    ">

                        <div className="
                            flex
                            items-start
                            gap-3
                        ">

                            <CreditCard
                                size={20}
                                className="
                                    text-yellow-600
                                    mt-0.5
                                "
                            />


                            <div>

                                <p className="
                                    font-semibold
                                    text-yellow-900
                                ">

                                    Manual UPI Payment

                                </p>


                                <p className="
                                    text-sm
                                    text-yellow-800
                                    mt-1
                                ">

                                    After booking, a unique
                                    payment code will be
                                    generated for the
                                    appointment.

                                </p>

                            </div>

                        </div>

                    </div>


                    {/* =====================================
                       SUBMIT
                    ===================================== */}

                    <div className="
                        flex
                        justify-end
                        pt-2
                    ">

                        <button

                            type="submit"

                            disabled={
                                isSubmitting
                            }

                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                                text-white
                                px-8
                                py-3
                                rounded-xl
                                font-semibold
                            "
                        >

                            {
                                isSubmitting
                                    ? "Booking..."
                                    : "Book Appointment"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};


/* =========================================================
   INFO BOX
========================================================= */

const InfoBox = ({

    label,

    value

}: {

    label: string;

    value: string | number;

}) => {

    return (

        <div className="
            bg-gray-50
            rounded-xl
            p-4
        ">

            <p className="
                text-xs
                text-gray-500
            ">

                {label}

            </p>


            <p className="
                font-semibold
                text-gray-900
                mt-1
            ">

                {value}

            </p>

        </div>

    );

};


export default AddAppointment;