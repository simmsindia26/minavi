import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    useNavigate,
    useSearchParams
} from "react-router-dom";

import {
    useForm
} from "react-hook-form";

import toast from "react-hot-toast";

import {
    Calendar,
    Clock,
    Search,
    Stethoscope,
    IndianRupee,
    MapPin,
    ArrowLeft,
    CheckCircle2
} from "lucide-react";

import api from "../../api/axios";


/* =========================================================
   TYPES
========================================================= */

interface Doctor {

    _id: string;

    doctorId: string;

    firstName: string;

    lastName: string;

    department: string;

    specialization: string;

    qualification: string;

    consultationFee: number;

    followUpFee: number;

    consultationStatus: string;

    acceptAppointments: boolean;

    photo?: string;

}


interface AppointmentForm {

    doctor: string;

    consultationType:
        | "NEW"
        | "FOLLOW_UP"
        | "ONLINE"
        | "EMERGENCY";

    appointmentDate: string;

    appointmentTime: string;

}


/* =========================================================
   COMPONENT
========================================================= */

const BookAppointment = () => {

    const navigate =
        useNavigate();

    const [
        searchParams
    ] = useSearchParams();


    /* =====================================================
       FOLLOW-UP PARAMETERS
    ===================================================== */

    const followUpDoctor =
        searchParams.get("doctor");

    const followUpDateParam =
        searchParams.get("date");


    const isFollowUp =
        Boolean(
            followUpDoctor &&
            followUpDateParam
        );


    const followUpDate =
        followUpDateParam
            ? followUpDateParam.substring(
                0,
                10
            )
            : "";


    /* =====================================================
       FORM
    ===================================================== */

    const {

        register,

        handleSubmit,

        setValue,

        watch,

        formState: {
            errors,
            isSubmitting
        }

    } = useForm<AppointmentForm>({

        defaultValues: {

            doctor:
                followUpDoctor || "",

            consultationType:
                isFollowUp
                    ? "FOLLOW_UP"
                    : "NEW",

            appointmentDate:
                followUpDate || "",

            appointmentTime:
                ""

        }

    });


    /* =====================================================
       STATE
    ===================================================== */

    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        doctors,
        setDoctors
    ] = useState<Doctor[]>([]);


    const [
        slots,
        setSlots
    ] = useState<string[]>([]);


    const [
        loadingSlots,
        setLoadingSlots
    ] = useState(false);


    const [
        search,
        setSearch
    ] = useState("");


    /* =====================================================
       WATCH
    ===================================================== */

    const selectedDoctorId =
        watch("doctor");

    const selectedDate =
        watch("appointmentDate");

    const selectedTime =
        watch("appointmentTime");


    /* =====================================================
       TODAY
    ===================================================== */

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    /* =====================================================
       LOAD DOCTORS
       EXISTING API - DO NOT CHANGE
    ===================================================== */

    const loadDoctors = async () => {

        try {

            setLoading(true);

            const res =
                await api.get(
                    "/patient/doctors"
                );

            const doctorData =
                res.data?.data || [];

            setDoctors(
                doctorData
            );

        }

        catch (error) {

            console.error(
                "Unable to load doctors:",
                error
            );

            toast.error(
                "Unable to load doctors"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       LOAD AVAILABLE SLOTS
       EXISTING API - DO NOT CHANGE
    ===================================================== */

    const loadSlots = async (
        doctorId: string,
        date: string
    ) => {

        if (
            !doctorId ||
            !date
        ) {

            setSlots([]);

            return;

        }


        try {

            setLoadingSlots(true);

            setSlots([]);

            setValue(
                "appointmentTime",
                ""
            );


            const res =
                await api.get(

                    `/patient/available-slots?doctor=${encodeURIComponent(
                        doctorId
                    )}&date=${encodeURIComponent(
                        date
                    )}`

                );


            setSlots(
                res.data?.data || []
            );

        }

        catch (error: any) {

            console.error(
                "Slot loading error:",
                error
            );

            setSlots([]);

            toast.error(

                error.response?.data?.message ||

                "Unable to load available slots"

            );

        }

        finally {

            setLoadingSlots(false);

        }

    };


    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    useEffect(() => {

        loadDoctors();

    }, []);


    /* =====================================================
       APPLY FOLLOW-UP PARAMETERS
    ===================================================== */

    useEffect(() => {

        if (!isFollowUp) {

            return;

        }


        if (followUpDoctor) {

            setValue(
                "doctor",
                followUpDoctor,
                {
                    shouldValidate: true
                }
            );

        }


        if (followUpDate) {

            setValue(
                "appointmentDate",
                followUpDate,
                {
                    shouldValidate: true
                }
            );

        }


        setValue(
            "consultationType",
            "FOLLOW_UP",
            {
                shouldValidate: true
            }
        );

    }, [
        isFollowUp,
        followUpDoctor,
        followUpDate,
        setValue
    ]);


    /* =====================================================
       LOAD SLOTS
    ===================================================== */

    useEffect(() => {

        if (
            selectedDoctorId &&
            selectedDate
        ) {

            loadSlots(
                selectedDoctorId,
                selectedDate
            );

        }

        else {

            setSlots([]);

        }

    }, [
        selectedDoctorId,
        selectedDate
    ]);


    /* =====================================================
       FILTER DOCTORS
    ===================================================== */

    const filteredDoctors =
        useMemo(() => {

            const keyword =
                search
                    .trim()
                    .toLowerCase();


            if (!keyword) {

                return doctors;

            }


            return doctors.filter(
                doctor => (

                    doctor.firstName
                        .toLowerCase()
                        .includes(keyword)

                    ||

                    doctor.lastName
                        .toLowerCase()
                        .includes(keyword)

                    ||

                    doctor.specialization
                        .toLowerCase()
                        .includes(keyword)

                    ||

                    doctor.department
                        .toLowerCase()
                        .includes(keyword)

                )
            );

        }, [
            doctors,
            search
        ]);


    /* =====================================================
       SELECTED DOCTOR
    ===================================================== */

    const selectedDoctor =
        doctors.find(
            doctor =>
                doctor._id ===
                selectedDoctorId
        );


    /* =====================================================
       SELECTED FEE
    ===================================================== */

    const selectedFee =
        selectedDoctor
            ? (
                isFollowUp
                    ? selectedDoctor.followUpFee
                    : selectedDoctor.consultationFee
            )
            : 0;


    /* =====================================================
       SELECT DOCTOR
    ===================================================== */

    const selectDoctor = (
        doctorId: string
    ) => {

        if (isFollowUp) {

            return;

        }


        setValue(
            "doctor",
            doctorId,
            {
                shouldValidate: true
            }
        );


        setValue(
            "appointmentTime",
            ""
        );


        setSlots([]);

    };


    /* =====================================================
       SUBMIT
       
       EXISTING BOOKING API IS PRESERVED
    ===================================================== */

    const onSubmit = async (
        data: AppointmentForm
    ) => {

        try {

            if (!data.doctor) {

                toast.error(
                    "Please select a doctor"
                );

                return;

            }


            if (!data.appointmentDate) {

                toast.error(
                    "Please select an appointment date"
                );

                return;

            }


            if (!data.appointmentTime) {

                toast.error(
                    "Please select an appointment time"
                );

                return;

            }


            const payload = {

                doctor:
                    data.doctor,

                appointmentDate:
                    data.appointmentDate,

                appointmentTime:
                    data.appointmentTime,

                consultationType:
                    isFollowUp
                        ? "FOLLOW_UP"
                        : data.consultationType

            };


            /* ==========================================
               EXISTING API
            ========================================== */

            const response =
                await api.post(
                    "/patient/book-appointment",
                    payload
                );


            /*
             * Do NOT change the booking API.
             *
             * We only save the appointment information
             * temporarily in router state for the payment
             * page.
             */

            toast.success(

                isFollowUp
                    ? "Follow-up appointment booked successfully"
                    : "Appointment booked successfully"

            );


            /* ==========================================
               PAYMENT PAGE
            ========================================== */

            navigate(
                "/patient/appointment-payment",
                {

                    state: {

                        /*
                         * If backend returns appointment ID,
                         * preserve it.
                         */

                        appointmentId:
                            response.data?.data?._id ||
                            response.data?.data?.id ||
                            "",

                        appointmentNumber:
                            response.data?.data?.appointmentNumber ||
                            "",

                        doctorId:
                            data.doctor,

                        doctorName:
                            selectedDoctor
                                ? `Dr. ${selectedDoctor.firstName} ${selectedDoctor.lastName}`
                                : "",

                        specialization:
                            selectedDoctor?.specialization ||
                            "",

                        department:
                            selectedDoctor?.department ||
                            "",

                        appointmentDate:
                            data.appointmentDate,

                        appointmentTime:
                            data.appointmentTime,

                        consultationType:
                            isFollowUp
                                ? "FOLLOW_UP"
                                : data.consultationType,

                        appointmentFee:
                            selectedFee

                    }

                }
            );

        }

        catch (error: any) {

            console.error(
                "Booking error:",
                error
            );


            toast.error(

                error.response?.data?.message ||

                "Booking failed"

            );

        }

    };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="
                min-h-[400px]
                flex
                items-center
                justify-center
            ">

                <div className="text-center">

                    <div className="
                        w-10
                        h-10
                        border-4
                        border-blue-200
                        border-t-blue-600
                        rounded-full
                        animate-spin
                        mx-auto
                    " />

                    <p className="
                        text-gray-500
                        mt-4
                    ">

                        Loading doctors...

                    </p>

                </div>

            </div>

        );

    }


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="
            max-w-7xl
            mx-auto
            space-y-8
        ">


            {/* HEADER */}

            <div className="
                flex
                items-start
                gap-4
            ">

                <button

                    type="button"

                    onClick={() =>
                        navigate(-1)
                    }

                    className="
                        mt-1
                        p-2
                        rounded-lg
                        border
                        hover:bg-gray-50
                    "
                >

                    <ArrowLeft
                        size={20}
                    />

                </button>


                <div>

                    <div className="
                        flex
                        items-center
                        gap-3
                    ">

                        <h1 className="
                            text-4xl
                            font-bold
                        ">

                            {
                                isFollowUp
                                    ? "Book Follow-up Appointment"
                                    : "Book Appointment"
                            }

                        </h1>


                        {
                            isFollowUp && (

                                <span className="
                                    px-3
                                    py-1
                                    rounded-full
                                    bg-green-100
                                    text-green-700
                                    text-sm
                                    font-semibold
                                ">

                                    FOLLOW-UP

                                </span>

                            )
                        }

                    </div>


                    <p className="
                        text-gray-500
                        mt-2
                    ">

                        {
                            isFollowUp

                                ? "Your doctor has recommended a follow-up visit. Select an available time slot."

                                : "Choose your preferred doctor and book an appointment."

                        }

                    </p>

                </div>

            </div>


            {/* FOLLOW-UP NOTICE */}

            {
                isFollowUp && (

                    <div className="
                        bg-blue-50
                        border
                        border-blue-200
                        rounded-2xl
                        p-6
                    ">

                        <div className="
                            flex
                            items-start
                            gap-4
                        ">

                            <div className="
                                bg-blue-600
                                text-white
                                p-3
                                rounded-xl
                            ">

                                <Calendar
                                    size={24}
                                />

                            </div>


                            <div>

                                <h2 className="
                                    font-bold
                                    text-blue-900
                                ">

                                    Follow-up Visit

                                </h2>


                                <p className="
                                    text-blue-800
                                    mt-1
                                ">

                                    Your doctor has requested a follow-up on:

                                </p>


                                <p className="
                                    text-xl
                                    font-bold
                                    text-blue-700
                                    mt-2
                                ">

                                    {
                                        new Date(
                                            `${followUpDate}T00:00:00`
                                        ).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "long",
                                                year: "numeric"
                                            }
                                        )
                                    }

                                </p>


                                {
                                    selectedDoctor && (

                                        <p className="
                                            text-blue-800
                                            mt-2
                                        ">

                                            Follow-up fee:

                                            {" "}

                                            <strong>

                                                ₹
                                                {
                                                    selectedDoctor.followUpFee ??
                                                    0
                                                }

                                            </strong>

                                        </p>

                                    )
                                }

                            </div>

                        </div>

                    </div>

                )
            }


            {/* SEARCH */}

            {
                !isFollowUp && (

                    <div className="
                        relative
                    ">

                        <Search

                            className="
                                absolute
                                left-4
                                top-3.5
                                text-gray-400
                            "

                            size={18}

                        />


                        <input

                            value={
                                search
                            }

                            onChange={
                                event =>
                                    setSearch(
                                        event.target.value
                                    )
                            }

                            placeholder="
                                Search by doctor, department or specialization
                            "

                            className="
                                w-full
                                border
                                rounded-xl
                                pl-11
                                pr-4
                                py-3
                                focus:outline-none
                                focus:ring-2
                                focus:ring-blue-500
                            "

                        />

                    </div>

                )
            }


            <form

                onSubmit={
                    handleSubmit(
                        onSubmit
                    )
                }

                className="
                    space-y-8
                "

            >


                {/* DOCTOR */}

                <div>

                    <h2 className="
                        text-2xl
                        font-bold
                        mb-5
                    ">

                        {
                            isFollowUp
                                ? "Selected Doctor"
                                : "Select Doctor"
                        }

                    </h2>


                    {
                        filteredDoctors.length === 0 ? (

                            <div className="
                                bg-white
                                rounded-xl
                                border
                                p-10
                                text-center
                                text-gray-500
                            ">

                                No doctors found.

                            </div>

                        ) : (

                            <div className="
                                grid
                                lg:grid-cols-2
                                gap-6
                            ">

                                {
                                    filteredDoctors.map(
                                        doctor => {

                                            const selected =
                                                selectedDoctorId ===
                                                doctor._id;


                                            const doctorFee =
                                                isFollowUp
                                                    ? doctor.followUpFee
                                                    : doctor.consultationFee;


                                            return (

                                                <div

                                                    key={
                                                        doctor._id
                                                    }

                                                    onClick={() =>
                                                        selectDoctor(
                                                            doctor._id
                                                        )
                                                    }

                                                    className={`
                                                        rounded-2xl
                                                        border-2
                                                        transition-all

                                                        ${
                                                            selected
                                                                ? "border-blue-600 bg-blue-50"
                                                                : "border-gray-200"
                                                        }

                                                        ${
                                                            !isFollowUp
                                                                ? "cursor-pointer hover:border-blue-400"
                                                                : ""
                                                        }
                                                    `}

                                                >

                                                    <div className="
                                                        p-6
                                                        flex
                                                        gap-5
                                                    ">


                                                        {/* PHOTO */}

                                                        <div>

                                                            {
                                                                doctor.photo ? (

                                                                    <img

                                                                        src={
                                                                            doctor.photo
                                                                        }

                                                                        alt={
                                                                            doctor.firstName
                                                                        }

                                                                        className="
                                                                            w-24
                                                                            h-24
                                                                            rounded-full
                                                                            object-cover
                                                                        "

                                                                    />

                                                                ) : (

                                                                    <div className="
                                                                        w-24
                                                                        h-24
                                                                        rounded-full
                                                                        bg-blue-100
                                                                        flex
                                                                        items-center
                                                                        justify-center
                                                                    ">

                                                                        <Stethoscope

                                                                            size={38}

                                                                            className="
                                                                                text-blue-600
                                                                            "

                                                                        />

                                                                    </div>

                                                                )
                                                            }

                                                        </div>


                                                        {/* DETAILS */}

                                                        <div className="
                                                            flex-1
                                                        ">

                                                            <div className="
                                                                flex
                                                                justify-between
                                                                gap-3
                                                            ">

                                                                <div>

                                                                    <h3 className="
                                                                        text-xl
                                                                        font-bold
                                                                    ">

                                                                        Dr.{" "}

                                                                        {
                                                                            doctor.firstName
                                                                        }{" "}

                                                                        {
                                                                            doctor.lastName
                                                                        }

                                                                    </h3>


                                                                    <p className="
                                                                        text-blue-600
                                                                    ">

                                                                        {
                                                                            doctor.specialization
                                                                        }

                                                                    </p>

                                                                </div>


                                                                <input

                                                                    type="radio"

                                                                    value={
                                                                        doctor._id
                                                                    }

                                                                    checked={
                                                                        selected
                                                                    }

                                                                    readOnly

                                                                    {...register(
                                                                        "doctor",
                                                                        {
                                                                            required:
                                                                                true
                                                                        }
                                                                    )}

                                                                />

                                                            </div>


                                                            <div className="
                                                                grid
                                                                grid-cols-2
                                                                gap-3
                                                                mt-5
                                                                text-sm
                                                            ">

                                                                <div className="
                                                                    flex
                                                                    items-center
                                                                    gap-2
                                                                ">

                                                                    <MapPin
                                                                        size={16}
                                                                    />

                                                                    {
                                                                        doctor.department
                                                                    }

                                                                </div>


                                                                <div className="
                                                                    flex
                                                                    items-start
                                                                    gap-2
                                                                ">

                                                                    <IndianRupee
                                                                        size={16}
                                                                        className="mt-0.5"
                                                                    />

                                                                    <div>

                                                                        <div className="
                                                                            font-semibold
                                                                        ">

                                                                            ₹
                                                                            {
                                                                                doctorFee ??
                                                                                0
                                                                            }

                                                                        </div>


                                                                        <div className="
                                                                            text-xs
                                                                            text-gray-500
                                                                        ">

                                                                            {
                                                                                isFollowUp
                                                                                    ? "Follow-up Fee"
                                                                                    : "Consultation Fee"
                                                                            }

                                                                        </div>

                                                                    </div>

                                                                </div>


                                                                <div>

                                                                    {
                                                                        doctor.qualification
                                                                    }

                                                                </div>


                                                                <div>

                                                                    <span

                                                                        className={`
                                                                            px-3
                                                                            py-1
                                                                            rounded-full
                                                                            text-xs

                                                                            ${
                                                                                doctor.acceptAppointments

                                                                                    ? "bg-green-100 text-green-700"

                                                                                    : "bg-red-100 text-red-700"
                                                                            }
                                                                        `}

                                                                    >

                                                                        {
                                                                            doctor.acceptAppointments

                                                                                ? "Accepting Appointments"

                                                                                : "Unavailable"
                                                                        }

                                                                    </span>

                                                                </div>

                                                            </div>

                                                        </div>

                                                    </div>

                                                </div>

                                            );

                                        }
                                    )
                                }

                            </div>

                        )
                    }


                    {
                        errors.doctor && (

                            <p className="
                                text-red-500
                                text-sm
                                mt-2
                            ">

                                Please select a doctor.

                            </p>

                        )
                    }

                </div>


                {/* APPOINTMENT DETAILS */}

                {
                    selectedDoctor && (

                        <div className="
                            bg-white
                            rounded-2xl
                            shadow
                            border
                            p-8
                            space-y-6
                        ">

                            <div className="
                                flex
                                items-center
                                justify-between
                            ">

                                <h2 className="
                                    text-2xl
                                    font-bold
                                ">

                                    Appointment Details

                                </h2>


                                {
                                    isFollowUp && (

                                        <span className="
                                            flex
                                            items-center
                                            gap-2
                                            text-green-700
                                            bg-green-100
                                            px-3
                                            py-2
                                            rounded-lg
                                            text-sm
                                            font-semibold
                                        ">

                                            <CheckCircle2
                                                size={17}
                                            />

                                            Follow-up

                                        </span>

                                    )
                                }

                            </div>


                            <div className="
                                grid
                                md:grid-cols-2
                                gap-6
                            ">


                                {/* TYPE */}

                                <div>

                                    <label className="
                                        font-medium
                                    ">

                                        Consultation Type

                                    </label>


                                    <select

                                        {...register(
                                            "consultationType"
                                        )}

                                        disabled={
                                            isFollowUp
                                        }

                                        className="
                                            w-full
                                            border
                                            rounded-xl
                                            p-3
                                            mt-2
                                            disabled:bg-gray-100
                                        "

                                    >

                                        <option value="NEW">

                                            New Consultation

                                        </option>

                                        <option value="FOLLOW_UP">

                                            Follow-up Consultation

                                        </option>

                                        <option value="ONLINE">

                                            Online Consultation

                                        </option>

                                        <option value="EMERGENCY">

                                            Emergency Consultation

                                        </option>

                                    </select>

                                </div>


                                {/* DATE */}

                                <div>

                                    <label className="
                                        font-medium
                                    ">

                                        Appointment Date

                                    </label>


                                    <input

                                        type="date"

                                        min={
                                            isFollowUp
                                                ? followUpDate
                                                : today
                                        }

                                        max={
                                            isFollowUp
                                                ? followUpDate
                                                : undefined
                                        }

                                        {...register(
                                            "appointmentDate",
                                            {
                                                required:
                                                    true
                                            }
                                        )}

                                        disabled={
                                            isFollowUp
                                        }

                                        className="
                                            w-full
                                            border
                                            rounded-xl
                                            p-3
                                            mt-2
                                            disabled:bg-gray-100
                                        "

                                    />


                                    {
                                        isFollowUp && (

                                            <p className="
                                                text-sm
                                                text-blue-600
                                                mt-2
                                            ">

                                                Follow-up date recommended by your doctor.

                                            </p>

                                        )
                                    }

                                </div>

                            </div>


                            {/* TIME */}

                            <div>

                                <label className="
                                    font-semibold
                                    flex
                                    items-center
                                    gap-2
                                    mb-4
                                ">

                                    <Clock
                                        size={18}
                                    />

                                    Available Time Slots

                                </label>


                                {
                                    !selectedDate ? (

                                        <div className="
                                            border
                                            rounded-xl
                                            p-6
                                            text-center
                                            text-gray-500
                                        ">

                                            Select an appointment date to view available slots.

                                        </div>

                                    ) : loadingSlots ? (

                                        <div className="
                                            border
                                            rounded-xl
                                            p-8
                                            text-center
                                        ">

                                            <div className="
                                                w-8
                                                h-8
                                                border-4
                                                border-blue-200
                                                border-t-blue-600
                                                rounded-full
                                                animate-spin
                                                mx-auto
                                            " />

                                            <p className="
                                                text-gray-500
                                                mt-3
                                            ">

                                                Loading available slots...

                                            </p>

                                        </div>

                                    ) : slots.length === 0 ? (

                                        <div className="
                                            border
                                            rounded-xl
                                            p-6
                                            text-center
                                            text-red-500
                                        ">

                                            No slots available for the selected date.

                                        </div>

                                    ) : (

                                        <div className="
                                            grid
                                            grid-cols-2
                                            md:grid-cols-4
                                            lg:grid-cols-5
                                            gap-4
                                        ">

                                            {
                                                slots.map(
                                                    slot => (

                                                        <label

                                                            key={
                                                                slot
                                                            }

                                                            className="
                                                                cursor-pointer
                                                            "

                                                        >

                                                            <input

                                                                type="radio"

                                                                value={
                                                                    slot
                                                                }

                                                                {...register(
                                                                    "appointmentTime",
                                                                    {
                                                                        required:
                                                                            true
                                                                    }
                                                                )}

                                                                className="
                                                                    peer
                                                                    hidden
                                                                "

                                                            />


                                                            <div className="
                                                                border
                                                                rounded-xl
                                                                py-4
                                                                text-center
                                                                transition-all
                                                                hover:border-blue-600
                                                                peer-checked:bg-blue-600
                                                                peer-checked:text-white
                                                                peer-checked:border-blue-600
                                                            ">

                                                                <Clock
                                                                    size={16}
                                                                    className="
                                                                        mx-auto
                                                                        mb-2
                                                                    "
                                                                />

                                                                {
                                                                    slot
                                                                }

                                                            </div>

                                                        </label>

                                                    )
                                                )
                                            }

                                        </div>

                                    )
                                }


                                {
                                    errors.appointmentTime && (

                                        <p className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        ">

                                            Please select a time slot.

                                        </p>

                                    )
                                }

                            </div>

                        </div>

                    )
                }


                {/* SUMMARY */}

                {
                    selectedDoctor &&
                    selectedTime && (

                        <div className="
                            bg-gradient-to-r
                            from-blue-600
                            to-indigo-600
                            text-white
                            rounded-2xl
                            p-8
                        ">

                            <h2 className="
                                text-2xl
                                font-bold
                                mb-6
                            ">

                                {
                                    isFollowUp
                                        ? "Follow-up Appointment Summary"
                                        : "Appointment Summary"
                                }

                            </h2>


                            <div className="
                                grid
                                md:grid-cols-2
                                gap-6
                            ">

                                <div className="
                                    space-y-3
                                ">

                                    <p>

                                        <strong>
                                            Doctor
                                        </strong>

                                        <br />

                                        Dr.{" "}

                                        {
                                            selectedDoctor.firstName
                                        }{" "}

                                        {
                                            selectedDoctor.lastName
                                        }

                                    </p>


                                    <p>

                                        <strong>
                                            Specialization
                                        </strong>

                                        <br />

                                        {
                                            selectedDoctor.specialization
                                        }

                                    </p>


                                    <p>

                                        <strong>
                                            Department
                                        </strong>

                                        <br />

                                        {
                                            selectedDoctor.department
                                        }

                                    </p>

                                </div>


                                <div className="
                                    space-y-3
                                ">

                                    <p>

                                        <strong>
                                            Date
                                        </strong>

                                        <br />

                                        {
                                            selectedDate
                                        }

                                    </p>


                                    <p>

                                        <strong>
                                            Time
                                        </strong>

                                        <br />

                                        {
                                            selectedTime
                                        }

                                    </p>


                                    <p>

                                        <strong>

                                            {
                                                isFollowUp
                                                    ? "Follow-up Fee"
                                                    : "Consultation Fee"
                                            }

                                        </strong>

                                        <br />

                                        <span className="
                                            text-xl
                                            font-bold
                                        ">

                                            ₹
                                            {
                                                selectedFee ?? 0
                                            }

                                        </span>

                                    </p>


                                    <p>

                                        <strong>
                                            Type
                                        </strong>

                                        <br />

                                        {
                                            isFollowUp
                                                ? "FOLLOW_UP"
                                                : watch(
                                                    "consultationType"
                                                )
                                        }

                                    </p>

                                </div>

                            </div>

                        </div>

                    )
                }


                {/* SUBMIT */}

                <div className="
                    flex
                    justify-end
                ">

                    <button

                        type="submit"

                        disabled={

                            isSubmitting ||

                            !selectedDoctor ||

                            !selectedDate ||

                            !selectedTime ||

                            loadingSlots

                        }

                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            disabled:bg-gray-400
                            disabled:cursor-not-allowed
                            text-white
                            px-10
                            py-4
                            rounded-xl
                            text-lg
                            font-semibold
                            transition-all
                        "

                    >

                        {
                            isSubmitting

                                ? "Booking Appointment..."

                                : isFollowUp

                                    ? "Book Follow-up Appointment"

                                    : "Book Appointment"
                        }

                    </button>

                </div>

            </form>

        </div>

    );

};


export default BookAppointment;