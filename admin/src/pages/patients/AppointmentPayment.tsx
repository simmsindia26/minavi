import { useLocation, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    CheckCircle2,
    Copy,
    IndianRupee,
    Smartphone
} from "lucide-react";
import toast from "react-hot-toast";

interface PaymentState {

    appointmentId?: string;

    appointmentNumber?: string;

    paymentReference?: string;

    doctorName: string;

    specialization?: string;

    department?: string;

    appointmentDate: string;

    appointmentTime: string;

    consultationType: string;

    appointmentFee: number;
}


const AppointmentPayment = () => {

    const navigate = useNavigate();

    const location = useLocation();

    const payment =
        location.state as PaymentState | null;


    /* ==========================================
       UPI SETTINGS
    ========================================== */

    const UPI_ID =
        "7750817880@ybl";

    const BUSINESS_NAME =
        "Minavi Clinic";


    /* ==========================================
       PAYMENT CODE
       
       This should come from backend.
       
       Example:
       MIN26A8K92
    ========================================== */

    const paymentCode =
        payment?.paymentReference ||
        payment?.appointmentNumber ||
        "PAYMENT";


    if (!payment) {

        return (

            <div className="
                max-w-xl
                mx-auto
                py-20
                text-center
            ">

                <h1 className="
                    text-2xl
                    font-bold
                ">

                    Payment details not found

                </h1>


                <button

                    onClick={() =>
                        navigate(
                            "/patient/book-appointment"
                        )
                    }

                    className="
                        mt-6
                        bg-blue-600
                        text-white
                        px-6
                        py-3
                        rounded-xl
                    "
                >

                    Book Appointment

                </button>

            </div>

        );

    }


    /* ==========================================
       UPI PAYMENT LINK
       
       tn = transaction note
       
       The unique code is automatically
       passed to the UPI app.
    ========================================== */

    const transactionNote =
        `Appointment ${paymentCode}`;


    const upiUrl =
        `upi://pay` +
        `?pa=${encodeURIComponent(UPI_ID)}` +
        `&pn=${encodeURIComponent(BUSINESS_NAME)}` +
        `&am=${encodeURIComponent(payment.appointmentFee)}` +
        `&cu=INR` +
        `&tn=${encodeURIComponent(transactionNote)}`;


    /* ==========================================
       COPY PAYMENT CODE
    ========================================== */

    const copyCode = async () => {

        try {

            await navigator.clipboard.writeText(
                paymentCode
            );

            toast.success(
                "Payment code copied"
            );

        }

        catch {

            toast.error(
                "Unable to copy code"
            );

        }

    };


    return (

        <div className="
            max-w-3xl
            mx-auto
            px-4
            py-6
            space-y-6
        ">


            {/* ======================================
               HEADER
            ====================================== */}

            <div className="
                flex
                items-center
                gap-3
            ">

                <button

                    onClick={() =>
                        navigate(-1)
                    }

                    className="
                        p-2
                        border
                        rounded-lg
                    "
                >

                    <ArrowLeft
                        size={20}
                    />

                </button>


                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                    ">

                        Appointment Payment

                    </h1>


                    <p className="
                        text-gray-500
                    ">

                        Complete payment using UPI

                    </p>

                </div>

            </div>


            {/* ======================================
               APPOINTMENT
            ====================================== */}

            <div className="
                bg-white
                border
                rounded-2xl
                p-6
                shadow-sm
            ">

                <h2 className="
                    text-xl
                    font-bold
                    mb-5
                ">

                    Appointment

                </h2>


                <div className="
                    grid
                    md:grid-cols-2
                    gap-5
                ">

                    <div>

                        <p className="
                            text-sm
                            text-gray-500
                        ">

                            Doctor

                        </p>


                        <p className="
                            font-semibold
                        ">

                            {
                                payment.doctorName
                            }

                        </p>

                    </div>


                    <div>

                        <p className="
                            text-sm
                            text-gray-500
                        ">

                            Date

                        </p>


                        <p className="
                            font-semibold
                        ">

                            {
                                payment.appointmentDate
                            }

                        </p>

                    </div>


                    <div>

                        <p className="
                            text-sm
                            text-gray-500
                        ">

                            Time

                        </p>


                        <p className="
                            font-semibold
                        ">

                            {
                                payment.appointmentTime
                            }

                        </p>

                    </div>


                    <div>

                        <p className="
                            text-sm
                            text-gray-500
                        ">

                            Type

                        </p>


                        <p className="
                            font-semibold
                        ">

                            {
                                payment.consultationType
                            }

                        </p>

                    </div>

                </div>

            </div>


            {/* ======================================
               PAYMENT
            ====================================== */}

            <div className="
                bg-white
                border
                rounded-2xl
                shadow-sm
                p-6
            ">

                <div className="
                    text-center
                ">

                    <p className="
                        text-gray-500
                    ">

                        Amount

                    </p>


                    <div className="
                        flex
                        justify-center
                        items-center
                        text-blue-600
                        mt-2
                    ">

                        <IndianRupee
                            size={28}
                        />

                        <span className="
                            text-4xl
                            font-bold
                        ">

                            {
                                Number(
                                    payment.appointmentFee
                                ).toLocaleString(
                                    "en-IN"
                                )
                            }

                        </span>

                    </div>

                </div>


                {/* ==================================
                   UNIQUE PAYMENT CODE
                ================================== */}

                <div className="
                    mt-6
                    bg-blue-50
                    border
                    border-blue-200
                    rounded-xl
                    p-5
                ">

                    <p className="
                        text-sm
                        text-blue-700
                        font-medium
                    ">

                        Payment Code

                    </p>


                    <div className="
                        flex
                        items-center
                        justify-between
                        gap-3
                        mt-2
                    ">

                        <span className="
                            text-2xl
                            font-bold
                            tracking-widest
                            text-blue-900
                        ">

                            {
                                paymentCode
                            }

                        </span>


                        <button

                            onClick={
                                copyCode
                            }

                            className="
                                p-2
                                bg-white
                                border
                                rounded-lg
                            "
                        >

                            <Copy
                                size={18}
                            />

                        </button>

                    </div>


                    <p className="
                        text-xs
                        text-blue-700
                        mt-3
                    ">

                        This code will automatically be
                        added to your UPI payment message.

                    </p>

                </div>


                {/* ==================================
                   UPI ID
                ================================== */}

                <div className="
                    mt-5
                    border
                    rounded-xl
                    p-4
                ">

                    <p className="
                        text-sm
                        text-gray-500
                    ">

                        UPI ID

                    </p>


                    <p className="
                        font-semibold
                        mt-1
                    ">

                        {
                            UPI_ID
                        }

                    </p>

                </div>


                {/* ==================================
                   PAY BUTTON
                ================================== */}

                <a

                    href={
                        upiUrl
                    }

                    className="
                        mt-6
                        w-full
                        bg-green-600
                        hover:bg-green-700
                        text-white
                        py-4
                        rounded-xl
                        font-bold
                        flex
                        items-center
                        justify-center
                        gap-2
                        text-lg
                    "
                >

                    <Smartphone
                        size={22}
                    />

                    Pay ₹
                    {
                        Number(
                            payment.appointmentFee
                        ).toLocaleString(
                            "en-IN"
                        )}

                    {" "}with UPI

                </a>

            </div>


            {/* ======================================
               AFTER PAYMENT
            ====================================== */}

            <div className="
                bg-green-50
                border
                border-green-200
                rounded-2xl
                p-6
            ">

                <div className="
                    flex
                    gap-3
                ">

                    <CheckCircle2
                        className="
                            text-green-600
                            shrink-0
                        "
                    />


                    <div>

                        <h3 className="
                            font-bold
                            text-green-900
                        ">

                            Payment Instructions

                        </h3>


                        <ol className="
                            mt-3
                            space-y-2
                            text-sm
                            text-green-800
                        ">

                            <li>
                                1. Tap <strong>Pay with UPI</strong>.
                            </li>

                            <li>
                                2. Complete the payment in your UPI app.
                            </li>

                            <li>
                                3. Make sure the payment message contains:
                                <strong> {paymentCode}</strong>.
                            </li>

                            <li>
                                4. No screenshot or UTR is required.
                            </li>

                            <li>
                                5. Admin will verify the payment and mark
                                the appointment as paid.
                            </li>

                        </ol>

                    </div>

                </div>

            </div>

        </div>

    );

};


export default AppointmentPayment;