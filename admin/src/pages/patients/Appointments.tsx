import {
    useEffect,
    useState
} from "react";

import {
    useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import {
    CreditCard,
    Info
} from "lucide-react";

import api from "../../api/axios";


/* =========================================================
   TYPES
========================================================= */

interface Appointment {

    _id: string;

    appointmentNumber?: string;

    appointmentDate: string;

    appointmentTime: string;

    consultationType: string;

    status: string;


    /* =====================================================
       PAYMENT
    ===================================================== */

    appointmentFee?: number;

    paymentAmount?: number;

    paymentReference?: string;

    paymentStatus?:
        | "PENDING"
        | "PAID"
        | "PARTIAL"
        | "REFUNDED";


    doctor: {

        _id: string;

        doctorId: string;

        firstName: string;

        lastName: string;

        specialization?: string;

        department?: string;

        consultationFee?: number;

        followUpFee?: number;

    };

}


/* =========================================================
   COMPONENT
========================================================= */

const Appointments = () => {

    const navigate =
        useNavigate();


    const [
        appointments,
        setAppointments
    ] = useState<Appointment[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    useEffect(() => {

        loadAppointments();

    }, []);


    /* =====================================================
       LOAD APPOINTMENTS

       EXISTING API - NOT CHANGED
    ===================================================== */

    const loadAppointments = async () => {

        try {

            setLoading(true);


            const res =
                await api.get(
                    "/patient/appointments"
                );


            setAppointments(
                res.data?.data || []
            );

        }

        catch (err) {

            console.error(
                err
            );


            toast.error(
                "Unable to load appointments"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       CANCEL APPOINTMENT
    ===================================================== */

    const cancelAppointment = async (
        id: string
    ) => {

        if (
            !confirm(
                "Cancel this appointment?"
            )
        ) {

            return;

        }


        try {

            await api.delete(
                `/patient/appointments/${id}`
            );


            toast.success(
                "Appointment Cancelled"
            );


            loadAppointments();

        }

        catch (err: any) {

            toast.error(

                err.response?.data?.message ||

                "Unable to cancel appointment"

            );

        }

    };


    /* =====================================================
       GO TO PAYMENT
    ===================================================== */

    const goToPayment = (
        item: Appointment
    ) => {

        /*
         * Use the fee already saved against
         * the appointment first.
         */

        let fee =
            Number(
                item.appointmentFee || 0
            );


        /*
         * Fallback only if old appointments
         * don't contain appointmentFee.
         */

        if (!fee) {

            if (
                item.consultationType ===
                "FOLLOW_UP"
            ) {

                fee =
                    Number(
                        item.doctor?.followUpFee ||
                        0
                    );

            }

            else {

                fee =
                    Number(
                        item.doctor?.consultationFee ||
                        0
                    );

            }

        }


        navigate(
            "/patient/appointment-payment",
            {

                state: {

                    appointmentId:
                        item._id,

                    appointmentNumber:
                        item.appointmentNumber ||
                        "",

                    paymentReference:
                        item.paymentReference ||
                        "",

                    doctorId:
                        item.doctor?._id ||
                        "",

                    doctorName:
                        `Dr. ${
                            item.doctor?.firstName || ""
                        } ${
                            item.doctor?.lastName || ""
                        }`.trim(),

                    specialization:
                        item.doctor?.specialization ||
                        "",

                    department:
                        item.doctor?.department ||
                        "",

                    appointmentDate:
                        item.appointmentDate,

                    appointmentTime:
                        item.appointmentTime,

                    consultationType:
                        item.consultationType,

                    appointmentFee:
                        fee,

                    paymentStatus:
                        item.paymentStatus ||
                        "PENDING"

                }

            }
        );

    };


    /* =====================================================
       STATUS STYLE
    ===================================================== */

    const getStatusClass = (
        status: string
    ) => {

        switch (status) {

            case "BOOKED":

                return "bg-blue-100 text-blue-700";


            case "CONFIRMED":

                return "bg-green-100 text-green-700";


            case "CHECKED_IN":

                return "bg-purple-100 text-purple-700";


            case "WAITING":

                return "bg-yellow-100 text-yellow-700";


            case "IN_CONSULTATION":

                return "bg-indigo-100 text-indigo-700";


            case "COMPLETED":

                return "bg-green-100 text-green-700";


            case "CANCELLED":

                return "bg-red-100 text-red-700";


            case "NO_SHOW":

                return "bg-gray-200 text-gray-700";


            case "POSTPONED":

            case "RESCHEDULED":

                return "bg-orange-100 text-orange-700";


            default:

                return "bg-gray-100 text-gray-700";

        }

    };


    /* =====================================================
       PAYMENT STATUS STYLE
    ===================================================== */

    const getPaymentClass = (
        status?: string
    ) => {

        switch (status) {

            case "PAID":

                return "bg-green-100 text-green-700";


            case "PARTIAL":

                return "bg-orange-100 text-orange-700";


            case "REFUNDED":

                return "bg-purple-100 text-purple-700";


            case "PENDING":

            default:

                return "bg-yellow-100 text-yellow-700";

        }

    };


    /* =====================================================
       CONSULTATION TYPE
    ===================================================== */

    const formatConsultationType = (
        type: string
    ) => {

        switch (type) {

            case "NEW":

                return "New Consultation";


            case "FOLLOW_UP":

                return "Follow-up";


            case "ONLINE":

                return "Online";


            case "EMERGENCY":

                return "Emergency";


            default:

                return type;

        }

    };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="
                flex
                justify-center
                items-center
                min-h-[300px]
            ">

                <div className="text-center">

                    <div className="
                        w-9
                        h-9
                        border-4
                        border-blue-200
                        border-t-blue-600
                        rounded-full
                        animate-spin
                        mx-auto
                    " />


                    <p className="
                        mt-3
                        text-gray-500
                    ">

                        Loading appointments...

                    </p>

                </div>

            </div>

        );

    }


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-6">


            {/* =================================================
               HEADER
            ================================================= */}

            <div className="
                flex
                justify-between
                items-center
            ">

                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                    ">

                        My Appointments

                    </h1>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        View and manage your appointments

                    </p>

                </div>

            </div>


            {/* =================================================
               PAYMENT INFORMATION
            ================================================= */}

            {
                appointments.some(
                    item =>
                        (
                            item.paymentStatus ||
                            "PENDING"
                        ) === "PENDING"

                        &&

                        item.status !==
                        "CANCELLED"
                )

                && (

                    <div className="
                        bg-blue-50
                        border
                        border-blue-200
                        rounded-xl
                        p-4
                    ">

                        <div className="
                            flex
                            items-start
                            gap-3
                        ">

                            <Info

                                size={21}

                                className="
                                    text-blue-600
                                    mt-0.5
                                    shrink-0
                                "

                            />


                            <div>

                                <p className="
                                    font-semibold
                                    text-blue-900
                                ">

                                    Already completed your payment?

                                </p>


                                <p className="
                                    text-sm
                                    text-blue-800
                                    mt-1
                                ">

                                    If you have already paid,
                                    please do not make another
                                    payment. Your payment may
                                    take up to{" "}

                                    <strong>
                                        2 hours
                                    </strong>

                                    {" "}to be verified and
                                    updated by the admin.

                                </p>

                            </div>

                        </div>

                    </div>

                )
            }


            {/* =================================================
               TABLE
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                shadow
                overflow-hidden
            ">

                <div className="
                    overflow-x-auto
                ">

                    <table className="
                        w-full
                    ">

                        <thead className="
                            bg-slate-100
                        ">

                            <tr>

                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Date

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Time

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Doctor

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Type

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Status

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Payment

                                </th>


                                <th className="
                                    text-center
                                    p-4
                                ">

                                    Action

                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {
                                appointments.length === 0
                                    ? (

                                        <tr>

                                            <td

                                                colSpan={7}

                                                className="
                                                    text-center
                                                    p-10
                                                    text-gray-500
                                                "
                                            >

                                                No Appointment Found

                                            </td>

                                        </tr>

                                    )

                                    : (

                                        appointments.map(
                                            item => {

                                                const paymentStatus =
                                                    item.paymentStatus ||
                                                    "PENDING";


                                                const canPay =
                                                    paymentStatus ===
                                                        "PENDING"

                                                    &&

                                                    item.status !==
                                                        "CANCELLED"

                                                    &&

                                                    item.status !==
                                                        "COMPLETED";


                                                return (

                                                    <tr

                                                        key={
                                                            item._id
                                                        }

                                                        className="
                                                            border-t
                                                            hover:bg-slate-50
                                                        "
                                                    >


                                                        {/* DATE */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            {
                                                                new Date(
                                                                    item.appointmentDate
                                                                ).toLocaleDateString(
                                                                    "en-IN",
                                                                    {

                                                                        day:
                                                                            "2-digit",

                                                                        month:
                                                                            "short",

                                                                        year:
                                                                            "numeric"

                                                                    }
                                                                )
                                                            }

                                                        </td>


                                                        {/* TIME */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <span className="
                                                                font-medium
                                                            ">

                                                                {
                                                                    item.appointmentTime
                                                                }

                                                            </span>

                                                        </td>


                                                        {/* DOCTOR */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <div className="
                                                                font-semibold
                                                            ">

                                                                Dr.{" "}

                                                                {
                                                                    item.doctor?.firstName
                                                                }{" "}

                                                                {
                                                                    item.doctor?.lastName
                                                                }

                                                            </div>


                                                            {
                                                                item.doctor
                                                                    ?.specialization

                                                                && (

                                                                    <small className="
                                                                        text-gray-500
                                                                    ">

                                                                        {
                                                                            item.doctor
                                                                                .specialization
                                                                        }

                                                                    </small>

                                                                )
                                                            }

                                                        </td>


                                                        {/* TYPE */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            {
                                                                formatConsultationType(
                                                                    item.consultationType
                                                                )
                                                            }

                                                        </td>


                                                        {/* APPOINTMENT STATUS */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <span

                                                                className={`
                                                                    px-3
                                                                    py-1
                                                                    rounded-full
                                                                    text-xs
                                                                    font-semibold

                                                                    ${
                                                                        getStatusClass(
                                                                            item.status
                                                                        )
                                                                    }
                                                                `}

                                                            >

                                                                {
                                                                    item.status.replace(
                                                                        /_/g,
                                                                        " "
                                                                    )
                                                                }

                                                            </span>

                                                        </td>


                                                        {/* PAYMENT */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <span

                                                                className={`
                                                                    px-3
                                                                    py-1
                                                                    rounded-full
                                                                    text-xs
                                                                    font-semibold

                                                                    ${
                                                                        getPaymentClass(
                                                                            paymentStatus
                                                                        )
                                                                    }
                                                                `}

                                                            >

                                                                {
                                                                    paymentStatus
                                                                }

                                                            </span>


                                                            {
                                                                item.appointmentFee !==
                                                                    undefined

                                                                && (

                                                                    <div className="
                                                                        text-xs
                                                                        text-gray-500
                                                                        mt-2
                                                                    ">

                                                                        ₹
                                                                        {
                                                                            Number(
                                                                                item.appointmentFee
                                                                            ).toLocaleString(
                                                                                "en-IN"
                                                                            )
                                                                        }

                                                                    </div>

                                                                )
                                                            }

                                                        </td>


                                                        {/* ACTION */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <div className="
                                                                flex
                                                                flex-wrap
                                                                justify-center
                                                                gap-2
                                                            ">


                                                                {/* ==================
                                                                   PAY NOW
                                                                ================== */}

                                                                {
                                                                    canPay && (

                                                                        <button

                                                                            type="button"

                                                                            onClick={() =>
                                                                                goToPayment(
                                                                                    item
                                                                                )
                                                                            }

                                                                            className="
                                                                                bg-green-600
                                                                                hover:bg-green-700
                                                                                text-white
                                                                                px-4
                                                                                py-2
                                                                                rounded-lg
                                                                                text-sm
                                                                                font-semibold
                                                                                flex
                                                                                items-center
                                                                                gap-2
                                                                            "
                                                                        >

                                                                            <CreditCard
                                                                                size={16}
                                                                            />

                                                                            Pay Now

                                                                        </button>

                                                                    )
                                                                }


                                                                {/* ==================
                                                                   PAID
                                                                ================== */}

                                                                {
                                                                    paymentStatus ===
                                                                        "PAID"

                                                                    && (

                                                                        <span className="
                                                                            bg-green-50
                                                                            text-green-700
                                                                            px-3
                                                                            py-2
                                                                            rounded-lg
                                                                            text-sm
                                                                            font-semibold
                                                                            flex
                                                                            items-center
                                                                            gap-1
                                                                        ">

                                                                            ✓ Paid

                                                                        </span>

                                                                    )
                                                                }


                                                                {/* ==================
                                                                   CANCEL
                                                                ================== */}

                                                                {
                                                                    (

                                                                        item.status ===
                                                                            "BOOKED"

                                                                        ||

                                                                        item.status ===
                                                                            "CONFIRMED"

                                                                    )

                                                                    && (

                                                                        <button

                                                                            type="button"

                                                                            onClick={() =>
                                                                                cancelAppointment(
                                                                                    item._id
                                                                                )
                                                                            }

                                                                            className="
                                                                                bg-red-500
                                                                                hover:bg-red-600
                                                                                text-white
                                                                                px-4
                                                                                py-2
                                                                                rounded-lg
                                                                                text-sm
                                                                                font-medium
                                                                            "
                                                                        >

                                                                            Cancel

                                                                        </button>

                                                                    )
                                                                }


                                                                {
                                                                    item.status ===
                                                                        "CANCELLED"

                                                                    && (

                                                                        <span className="
                                                                            text-gray-400
                                                                            text-sm
                                                                        ">

                                                                            Cancelled

                                                                        </span>

                                                                    )
                                                                }


                                                                {
                                                                    item.status ===
                                                                        "COMPLETED"

                                                                    && (

                                                                        <span className="
                                                                            text-green-600
                                                                            text-sm
                                                                        ">

                                                                            Completed

                                                                        </span>

                                                                    )
                                                                }

                                                            </div>

                                                        </td>

                                                    </tr>

                                                );

                                            }
                                        )

                                    )
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};


export default Appointments;