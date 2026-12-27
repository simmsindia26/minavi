import {
    useEffect,
    useMemo,
    useState
} from "react";

import {
    Search,
    CreditCard,
    CheckCircle2,
    Clock,
    XCircle,
    IndianRupee
} from "lucide-react";

import toast from "react-hot-toast";

import api from "../../api/axios";


/* =========================================================
   TYPES
========================================================= */

interface Appointment {

    _id: string;

    appointmentNumber?: string;

    paymentReference?: string;

    appointmentDate: string;

    appointmentTime: string;

    consultationType: string;

    status: string;

    appointmentFee?: number;

    paymentAmount?: number;

    paymentStatus?:
        | "PENDING"
        | "PAID"
        | "PARTIAL"
        | "REFUNDED";


    patient?: {

        _id: string;

        patientId?: string;

        firstName: string;

        lastName?: string;

        mobile?: string;

    };


    doctor?: {

        _id: string;

        doctorId?: string;

        firstName: string;

        lastName?: string;

        specialization?: string;

        department?: string;

    };

}


/* =========================================================
   COMPONENT
========================================================= */

const Payments = () => {

    const [
        appointments,
        setAppointments
    ] = useState<Appointment[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        filter,
        setFilter
    ] = useState<
        "ALL" |
        "PENDING" |
        "PAID" |
        "PARTIAL" |
        "REFUNDED"
    >("ALL");


    /* =====================================================
       LOAD PAYMENTS

       Uses existing admin appointments API.
       
       Change ONLY this URL if your admin API
       uses another endpoint.
    ===================================================== */

    useEffect(() => {

        loadPayments();

    }, []);


    const loadPayments = async () => {

        try {

            setLoading(true);


            const res =
                await api.get(
                    "/appointments"
                );


            setAppointments(
                res.data?.data || []
            );

        }

        catch (error) {

            console.error(
                "Payments error:",
                error
            );


            toast.error(
                "Unable to load payments"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       PAYMENT STATUS
    ===================================================== */

    const paymentStatus = (
        item: Appointment
    ) => {

        return (
            item.paymentStatus ||
            "PENDING"
        );

    };


    /* =====================================================
       SEARCH + FILTER
    ===================================================== */

    const filteredPayments =
        useMemo(() => {

            return appointments.filter(
                item => {

                    const status =
                        paymentStatus(item);


                    const matchesStatus =
                        filter === "ALL" ||
                        status === filter;


                    const patientName =
                        `
                        ${item.patient?.firstName || ""}
                        ${item.patient?.lastName || ""}
                        `.toLowerCase();


                    const doctorName =
                        `
                        ${item.doctor?.firstName || ""}
                        ${item.doctor?.lastName || ""}
                        `.toLowerCase();


                    const appointmentNumber =
                        (
                            item.appointmentNumber ||
                            ""
                        ).toLowerCase();


                    const paymentCode =
                        (
                            item.paymentReference ||
                            ""
                        ).toLowerCase();


                    const mobile =
                        (
                            item.patient?.mobile ||
                            ""
                        ).toLowerCase();


                    const keyword =
                        search
                            .trim()
                            .toLowerCase();


                    const matchesSearch =
                        !keyword ||

                        patientName.includes(
                            keyword
                        ) ||

                        doctorName.includes(
                            keyword
                        ) ||

                        appointmentNumber.includes(
                            keyword
                        ) ||

                        paymentCode.includes(
                            keyword
                        ) ||

                        mobile.includes(
                            keyword
                        );


                    return (
                        matchesStatus &&
                        matchesSearch
                    );

                }
            );

        }, [
            appointments,
            search,
            filter
        ]);


    /* =====================================================
       COUNTS
    ===================================================== */

    const total =
        appointments.length;


    const pending =
        appointments.filter(
            item =>
                paymentStatus(item) ===
                "PENDING"
        ).length;


    const paid =
        appointments.filter(
            item =>
                paymentStatus(item) ===
                "PAID"
        ).length;


    const partial =
        appointments.filter(
            item =>
                paymentStatus(item) ===
                "PARTIAL"
        ).length;


    const refunded =
        appointments.filter(
            item =>
                paymentStatus(item) ===
                "REFUNDED"
        ).length;


    /* =====================================================
       TOTAL AMOUNTS
    ===================================================== */

    const totalAmount =
        appointments.reduce(
            (
                total,
                item
            ) => {

                return (
                    total +
                    Number(
                        item.appointmentFee ||
                        0
                    )
                );

            },
            0
        );


    const receivedAmount =
        appointments.reduce(
            (
                total,
                item
            ) => {

                const status =
                    paymentStatus(item);


                if (
                    status === "PAID" ||
                    status === "PARTIAL"
                ) {

                    return (
                        total +
                        Number(
                            item.paymentAmount ||
                            (
                                status === "PAID"
                                    ? item.appointmentFee
                                    : 0
                            ) ||
                            0
                        )
                    );

                }


                return total;

            },
            0
        );


    /* =====================================================
       VERIFY PAYMENT
       
       This assumes your backend provides:
       
       PATCH /appointments/:id/payment
       
       If your route is different, change this URL only.
    ===================================================== */

    const verifyPayment = async (
        item: Appointment
    ) => {

        if (
            paymentStatus(item) ===
            "PAID"
        ) {

            return;

        }


        const confirmed =
            window.confirm(
                `Verify payment for ${

                    item.patient?.firstName ||
                    "patient"

                } ${
                    item.patient?.lastName ||
                    ""
                }?

Payment Code: ${
                    item.paymentReference ||
                    item.appointmentNumber ||
                    "N/A"
                }

Amount: ₹${
                    Number(
                        item.appointmentFee ||
                        0
                    ).toLocaleString(
                        "en-IN"
                    )
                }`
            );


        if (!confirmed) {

            return;

        }


        try {

            await api.patch(

                `/appointments/${item._id}/payment`,

                {

                    paymentStatus:
                        "PAID",

                    paymentAmount:
                        Number(
                            item.appointmentFee ||
                            0
                        )

                }

            );


            toast.success(
                "Payment verified successfully"
            );


            loadPayments();

        }

        catch (error: any) {

            console.error(
                error
            );


            toast.error(

                error.response?.data?.message ||

                "Unable to verify payment"

            );

        }

    };


    /* =====================================================
       MARK REFUNDED
    ===================================================== */

    const refundPayment = async (
        item: Appointment
    ) => {

        const confirmed =
            window.confirm(
                "Mark this payment as refunded?"
            );


        if (!confirmed) {

            return;

        }


        try {

            await api.patch(

                `/appointments/${item._id}/payment`,

                {

                    paymentStatus:
                        "REFUNDED"

                }

            );


            toast.success(
                "Payment marked as refunded"
            );


            loadPayments();

        }

        catch (error: any) {

            toast.error(

                error.response?.data?.message ||

                "Unable to update payment"

            );

        }

    };


    /* =====================================================
       STATUS BADGE
    ===================================================== */

    const StatusBadge = ({
        status
    }: {
        status: string
    }) => {

        if (
            status === "PAID"
        ) {

            return (

                <span className="
                    inline-flex
                    items-center
                    gap-1
                    px-3
                    py-1.5
                    rounded-full
                    text-xs
                    font-semibold
                    bg-green-100
                    text-green-700
                ">

                    <CheckCircle2
                        size={15}
                    />

                    Paid

                </span>

            );

        }


        if (
            status === "REFUNDED"
        ) {

            return (

                <span className="
                    inline-flex
                    items-center
                    gap-1
                    px-3
                    py-1.5
                    rounded-full
                    text-xs
                    font-semibold
                    bg-purple-100
                    text-purple-700
                ">

                    <XCircle
                        size={15}
                    />

                    Refunded

                </span>

            );

        }


        if (
            status === "PARTIAL"
        ) {

            return (

                <span className="
                    inline-flex
                    items-center
                    gap-1
                    px-3
                    py-1.5
                    rounded-full
                    text-xs
                    font-semibold
                    bg-orange-100
                    text-orange-700
                ">

                    <Clock
                        size={15}
                    />

                    Partial

                </span>

            );

        }


        return (

            <span className="
                inline-flex
                items-center
                gap-1
                px-3
                py-1.5
                rounded-full
                text-xs
                font-semibold
                bg-yellow-100
                text-yellow-700
            ">

                <Clock
                    size={15}
                />

                Pending

            </span>

        );

    };


    /* =====================================================
       CONSULTATION TYPE
    ===================================================== */

    const formatType = (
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
                min-h-[400px]
                flex
                items-center
                justify-center
            ">

                <div className="
                    text-center
                ">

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
                        mt-4
                        text-gray-500
                    ">

                        Loading payments...

                    </p>

                </div>

            </div>

        );

    }


    return (

        <div className="
            space-y-6
        ">


            {/* =================================================
               HEADER
            ================================================= */}

            <div>

                <h1 className="
                    text-3xl
                    font-bold
                    text-gray-900
                ">

                    Payments

                </h1>


                <p className="
                    text-gray-500
                    mt-1
                ">

                    Manage appointment payments and verify
                    UPI transactions.

                </p>

            </div>


            {/* =================================================
               SUMMARY
            ================================================= */}

            <div className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-5
                gap-4
            ">


                <SummaryCard

                    title="Total"
                    value={total}
                    icon={
                        <CreditCard
                            size={21}
                        />
                    }

                />


                <SummaryCard

                    title="Pending"
                    value={pending}
                    icon={
                        <Clock
                            size={21}
                        />
                    }

                    valueClass="
                        text-yellow-600
                    "

                />


                <SummaryCard

                    title="Paid"
                    value={paid}
                    icon={
                        <CheckCircle2
                            size={21}
                        />
                    }

                    valueClass="
                        text-green-600
                    "

                />


                <SummaryCard

                    title="Partial"
                    value={partial}
                    icon={
                        <IndianRupee
                            size={21}
                        />
                    }

                    valueClass="
                        text-orange-600
                    "

                />


                <SummaryCard

                    title="Received"
                    value={`₹${receivedAmount.toLocaleString(
                        "en-IN"
                    )}`}

                    icon={
                        <IndianRupee
                            size={21}
                        />
                    }

                    valueClass="
                        text-blue-600
                    "

                />

            </div>


            {/* =================================================
               SEARCH / FILTER
            ================================================= */}

            <div className="
                bg-white
                border
                rounded-2xl
                p-4
                flex
                flex-col
                lg:flex-row
                gap-4
            ">


                <div className="
                    relative
                    flex-1
                ">

                    <Search

                        size={18}

                        className="
                            absolute
                            left-3
                            top-3.5
                            text-gray-400
                        "

                    />


                    <input

                        type="text"

                        value={
                            search
                        }

                        onChange={
                            e =>
                                setSearch(
                                    e.target.value
                                )
                        }

                        placeholder="
                            Search patient, doctor, appointment or payment code
                        "

                        className="
                            w-full
                            border
                            rounded-xl
                            pl-10
                            pr-4
                            py-3
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "

                    />

                </div>


                <select

                    value={
                        filter
                    }

                    onChange={
                        e =>
                            setFilter(
                                e.target.value as
                                    | "ALL"
                                    | "PENDING"
                                    | "PAID"
                                    | "PARTIAL"
                                    | "REFUNDED"
                            )
                    }

                    className="
                        border
                        rounded-xl
                        px-4
                        py-3
                        min-w-[180px]
                        outline-none
                        focus:ring-2
                        focus:ring-blue-500
                    "
                >

                    <option value="ALL">

                        All Payments

                    </option>

                    <option value="PENDING">

                        Pending

                    </option>

                    <option value="PAID">

                        Paid

                    </option>

                    <option value="PARTIAL">

                        Partial

                    </option>

                    <option value="REFUNDED">

                        Refunded

                    </option>

                </select>

            </div>


            {/* =================================================
               TABLE
            ================================================= */}

            <div className="
                bg-white
                border
                rounded-2xl
                shadow-sm
                overflow-hidden
            ">

                <div className="
                    overflow-x-auto
                ">

                    <table className="
                        w-full
                        min-w-[1150px]
                    ">

                        <thead className="
                            bg-slate-100
                        ">

                            <tr>

                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Appointment

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Patient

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

                                    Date

                                </th>


                                <th className="
                                    text-left
                                    p-4
                                ">

                                    Type

                                </th>


                                <th className="
                                    text-right
                                    p-4
                                ">

                                    Amount

                                </th>


                                <th className="
                                    text-center
                                    p-4
                                ">

                                    Payment Code

                                </th>


                                <th className="
                                    text-center
                                    p-4
                                ">

                                    Status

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
                                filteredPayments.length === 0

                                    ? (

                                        <tr>

                                            <td
                                                colSpan={9}
                                                className="
                                                    py-14
                                                    text-center
                                                    text-gray-500
                                                "
                                            >

                                                No payment records found.

                                            </td>

                                        </tr>

                                    )

                                    : (

                                        filteredPayments.map(
                                            item => {

                                                const status =
                                                    paymentStatus(
                                                        item
                                                    );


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


                                                        {/* APPOINTMENT */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <p className="
                                                                font-semibold
                                                            ">

                                                                {
                                                                    item.appointmentNumber ||
                                                                    "—"
                                                                }

                                                            </p>

                                                        </td>


                                                        {/* PATIENT */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <p className="
                                                                font-semibold
                                                            ">

                                                                {
                                                                    item.patient?.firstName
                                                                }{" "}

                                                                {
                                                                    item.patient?.lastName
                                                                }

                                                            </p>


                                                            {
                                                                item.patient?.patientId
                                                                && (

                                                                    <p className="
                                                                        text-xs
                                                                        text-gray-500
                                                                        mt-1
                                                                    ">

                                                                        ID:{" "}

                                                                        {
                                                                            item.patient.patientId
                                                                        }

                                                                    </p>

                                                                )
                                                            }


                                                            {
                                                                item.patient?.mobile
                                                                && (

                                                                    <p className="
                                                                        text-xs
                                                                        text-gray-500
                                                                    ">

                                                                        {
                                                                            item.patient.mobile
                                                                        }

                                                                    </p>

                                                                )
                                                            }

                                                        </td>


                                                        {/* DOCTOR */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <p className="
                                                                font-medium
                                                            ">

                                                                Dr.{" "}

                                                                {
                                                                    item.doctor?.firstName
                                                                }{" "}

                                                                {
                                                                    item.doctor?.lastName
                                                                }

                                                            </p>


                                                            {
                                                                item.doctor?.specialization
                                                                && (

                                                                    <p className="
                                                                        text-xs
                                                                        text-gray-500
                                                                        mt-1
                                                                    ">

                                                                        {
                                                                            item.doctor.specialization
                                                                        }

                                                                    </p>

                                                                )
                                                            }

                                                        </td>


                                                        {/* DATE */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            <p className="
                                                                font-medium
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

                                                            </p>


                                                            <p className="
                                                                text-xs
                                                                text-gray-500
                                                                mt-1
                                                            ">

                                                                {
                                                                    item.appointmentTime
                                                                }

                                                            </p>

                                                        </td>


                                                        {/* TYPE */}

                                                        <td className="
                                                            p-4
                                                        ">

                                                            {
                                                                formatType(
                                                                    item.consultationType
                                                                )
                                                            }

                                                        </td>


                                                        {/* AMOUNT */}

                                                        <td className="
                                                            p-4
                                                            text-right
                                                        ">

                                                            <span className="
                                                                font-bold
                                                                inline-flex
                                                                items-center
                                                            ">

                                                                <IndianRupee
                                                                    size={15}
                                                                />

                                                                {
                                                                    Number(
                                                                        item.appointmentFee ||
                                                                        0
                                                                    ).toLocaleString(
                                                                        "en-IN"
                                                                    )
                                                                }

                                                            </span>


                                                            {
                                                                status ===
                                                                    "PARTIAL"

                                                                && (

                                                                    <p className="
                                                                        text-xs
                                                                        text-gray-500
                                                                        mt-1
                                                                    ">

                                                                        Paid ₹
                                                                        {
                                                                            Number(
                                                                                item.paymentAmount ||
                                                                                0
                                                                            ).toLocaleString(
                                                                                "en-IN"
                                                                            )
                                                                        }

                                                                    </p>

                                                                )
                                                            }

                                                        </td>


                                                        {/* PAYMENT CODE */}

                                                        <td className="
                                                            p-4
                                                            text-center
                                                        ">

                                                            <span className="
                                                                font-mono
                                                                font-bold
                                                                text-blue-700
                                                                bg-blue-50
                                                                border
                                                                border-blue-200
                                                                px-3
                                                                py-1.5
                                                                rounded-lg
                                                                text-sm
                                                            ">

                                                                {
                                                                    item.paymentReference ||
                                                                    "—"
                                                                }

                                                            </span>

                                                        </td>


                                                        {/* STATUS */}

                                                        <td className="
                                                            p-4
                                                            text-center
                                                        ">

                                                            <StatusBadge
                                                                status={
                                                                    status
                                                                }
                                                            />

                                                        </td>


                                                        {/* ACTION */}

                                                        <td className="
                                                            p-4
                                                            text-center
                                                        ">

                                                            {
                                                                status ===
                                                                    "PENDING"

                                                                && (

                                                                    <button

                                                                        type="button"

                                                                        onClick={() =>
                                                                            verifyPayment(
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
                                                                        "
                                                                    >

                                                                        Verify Payment

                                                                    </button>

                                                                )
                                                            }


                                                            {
                                                                status ===
                                                                    "PAID"

                                                                && (

                                                                    <button

                                                                        type="button"

                                                                        onClick={() =>
                                                                            refundPayment(
                                                                                item
                                                                            )
                                                                        }

                                                                        className="
                                                                            border
                                                                            border-red-300
                                                                            text-red-600
                                                                            hover:bg-red-50
                                                                            px-4
                                                                            py-2
                                                                            rounded-lg
                                                                            text-sm
                                                                            font-medium
                                                                        "
                                                                    >

                                                                        Refund

                                                                    </button>

                                                                )
                                                            }


                                                            {
                                                                status ===
                                                                    "REFUNDED"

                                                                && (

                                                                    <span className="
                                                                        text-gray-400
                                                                        text-sm
                                                                    ">

                                                                        Completed

                                                                    </span>

                                                                )
                                                            }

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


            {/* =================================================
               ADMIN NOTE
            ================================================= */}

            {
                pending > 0 && (

                    <div className="
                        bg-yellow-50
                        border
                        border-yellow-200
                        rounded-xl
                        p-4
                        text-sm
                        text-yellow-800
                    ">

                        <strong>
                            {pending} payment(s) pending verification.
                        </strong>

                        {" "}Match the patient's unique payment code
                        with the UPI transaction before clicking
                        <strong> Verify Payment</strong>.

                    </div>

                )
            }

        </div>

    );

};


/* =========================================================
   SUMMARY CARD
========================================================= */

const SummaryCard = ({
    title,
    value,
    icon,
    valueClass = ""
}: {
    title: string;

    value: string | number;

    icon: React.ReactNode;

    valueClass?: string;
}) => {

    return (

        <div className="
            bg-white
            border
            rounded-2xl
            p-5
            shadow-sm
        ">

            <div className="
                flex
                justify-between
                items-center
            ">

                <div>

                    <p className="
                        text-sm
                        text-gray-500
                    ">

                        {
                            title
                        }

                    </p>


                    <p className={`
                        text-2xl
                        font-bold
                        mt-1
                        ${valueClass}
                    `}>

                        {
                            value
                        }

                    </p>

                </div>


                <div className="
                    p-3
                    rounded-xl
                    bg-blue-50
                    text-blue-600
                ">

                    {
                        icon
                    }

                </div>

            </div>

        </div>

    );

};


export default Payments;