import { useEffect, useState } from "react";
import {
    Search,
    CalendarDays,
    User,
    Stethoscope,
    Eye,
    Printer
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";


interface Patient {

    patientId?: string;

    firstName?: string;

    lastName?: string;

}


interface Doctor {

    doctorId?: string;

    firstName?: string;

    lastName?: string;

    specialization?: string;

}


interface Prescription {

    _id: string;

    prescriptionNumber?: string;

    patient?: Patient;

    doctor?: Doctor;

    medicines?: any[];

    createdAt?: string;

}


const Prescriptions = () => {

    const [
        prescriptions,
        setPrescriptions
    ] = useState<Prescription[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        search,
        setSearch
    ] = useState("");


    /* =====================================================
       LOAD PRESCRIPTIONS
    ===================================================== */

    useEffect(() => {

        loadPrescriptions();

    }, []);


    const loadPrescriptions = async () => {

        try {

            setLoading(true);


            const res =
                await api.get(
                    "/prescriptions"
                );


            setPrescriptions(
                res.data?.data || []
            );

        }

        catch (error: any) {

            console.error(
                "Prescription loading error:",
                error
            );


            toast.error(
                error.response?.data?.message ||
                "Unable to load prescriptions"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    const formatDate = (
        date?: string
    ) => {

        if (!date) {

            return "-";

        }


        const value =
            new Date(date);


        if (
            Number.isNaN(
                value.getTime()
            )
        ) {

            return "-";

        }


        return value.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    /* =====================================================
       PATIENT NAME
    ===================================================== */

    const patientName = (
        patient?: Patient
    ) => {

        if (!patient) {

            return "Unknown Patient";

        }


        return `${patient.firstName || ""} ${
            patient.lastName || ""
        }`.trim();

    };


    /* =====================================================
       DOCTOR NAME
    ===================================================== */

    const doctorName = (
        doctor?: Doctor
    ) => {

        if (!doctor) {

            return "Unknown Doctor";

        }


        return `Dr. ${
            doctor.firstName || ""
        } ${
            doctor.lastName || ""
        }`.trim();

    };


    /* =====================================================
       SEARCH
    ===================================================== */

    const filtered =
        prescriptions.filter(
            prescription => {

                const patient =
                    patientName(
                        prescription.patient
                    ).toLowerCase();


                const doctor =
                    doctorName(
                        prescription.doctor
                    ).toLowerCase();


                const number =
                    (
                        prescription
                            .prescriptionNumber ||
                        ""
                    ).toLowerCase();


                const term =
                    search
                        .toLowerCase()
                        .trim();


                return (

                    patient.includes(
                        term
                    ) ||

                    doctor.includes(
                        term
                    ) ||

                    number.includes(
                        term
                    )

                );

            }
        );


    /* =====================================================
       PRINT PRESCRIPTION
    ===================================================== */

    const printPrescription = async (
        id: string
    ) => {

        try {

            toast.loading(
                "Preparing prescription...",
                {
                    id:
                        "print-prescription"
                }
            );


            /* ==========================================
               REQUEST PDF THROUGH AXIOS

               This is important because the Axios
               interceptor attaches the staff token.
            ========================================== */

            const response =
                await api.get(
                    `/prescriptions/${id}/print`,
                    {
                        responseType:
                            "blob"
                    }
                );


            /* ==========================================
               SAFE CONTENT TYPE

               AxiosHeaders can return string,
               number, boolean, string[] etc.

               We only accept string here.
            ========================================== */

            const header =
                response.headers[
                    "content-type"
                ];


            const contentType =
                typeof header === "string"
                    ? header
                    : "application/pdf";


            /* ==========================================
               CREATE PDF BLOB
            ========================================== */

            const blob =
                new Blob(
                    [response.data],
                    {
                        type:
                            contentType
                    }
                );


            /* ==========================================
               CREATE OBJECT URL
            ========================================== */

            const url =
                window.URL.createObjectURL(
                    blob
                );


            /* ==========================================
               OPEN PDF
            ========================================== */

            const printWindow =
                window.open(
                    url,
                    "_blank"
                );


            if (!printWindow) {

                toast.error(
                    "Please allow pop-ups for printing",
                    {
                        id:
                            "print-prescription"
                    }
                );


                window.URL.revokeObjectURL(
                    url
                );


                return;

            }


            printWindow.focus();


            toast.success(
                "Prescription opened",
                {
                    id:
                        "print-prescription"
                }
            );


            /* ==========================================
               CLEANUP
            ========================================== */

            setTimeout(() => {

                window.URL.revokeObjectURL(
                    url
                );

            }, 60000);

        }

        catch (error: any) {

            console.error(
                "Print prescription error:",
                error
            );


            let message =
                "Unable to print prescription";


            /* ==========================================
               BACKEND ERROR MAY ARRIVE AS BLOB
            ========================================== */

            if (
                error.response?.data
                instanceof Blob
            ) {

                try {

                    const text =
                        await error.response.data.text();


                    const data =
                        JSON.parse(
                            text
                        );


                    message =
                        data.message ||
                        message;

                }

                catch {

                    // Keep default message

                }

            }

            else if (
                error.response?.data?.message
            ) {

                message =
                    error.response.data.message;

            }


            toast.error(
                message,
                {
                    id:
                        "print-prescription"
                }
            );

        }

    };


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-6">


            {/* =================================================
                HEADER
            ================================================= */}

            <div>

                <h1 className="text-3xl font-bold">

                    Prescriptions

                </h1>


                <p className="text-gray-500 mt-1">

                    Manage patient prescriptions

                </p>

            </div>


            {/* =================================================
                SEARCH
            ================================================= */}

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow
                    p-4
                "
            >

                <div className="relative">

                    <Search
                        size={19}
                        className="
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-gray-400
                        "
                    />


                    <input
                        type="text"
                        value={
                            search
                        }
                        onChange={
                            (e) =>
                                setSearch(
                                    e.target.value
                                )
                        }
                        placeholder="
                            Search patient, doctor or prescription...
                        "
                        className="
                            w-full
                            border
                            rounded-lg
                            pl-10
                            pr-4
                            py-2.5
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                        "
                    />

                </div>

            </div>


            {/* =================================================
                TABLE
            ================================================= */}

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow
                    overflow-hidden
                "
            >

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead
                            className="
                                bg-slate-100
                                text-left
                            "
                        >

                            <tr>

                                <th className="p-4">

                                    Prescription

                                </th>


                                <th>

                                    Patient

                                </th>


                                <th>

                                    Doctor

                                </th>


                                <th>

                                    Date

                                </th>


                                <th>

                                    Medicines

                                </th>


                                <th>

                                    Action

                                </th>

                            </tr>

                        </thead>


                        <tbody>


                            {/* =================================
                                LOADING
                            ================================= */}

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan={6}
                                        className="
                                            text-center
                                            py-12
                                            text-gray-500
                                        "
                                    >

                                        Loading prescriptions...

                                    </td>

                                </tr>

                            )


                            /* =================================
                               EMPTY
                            ================================= */

                            : filtered.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={6}
                                        className="
                                            text-center
                                            py-12
                                            text-gray-500
                                        "
                                    >

                                        No prescriptions found.

                                    </td>

                                </tr>

                            )


                            /* =================================
                               DATA
                            ================================= */

                            : (

                                filtered.map(
                                    prescription => (

                                        <tr
                                            key={
                                                prescription._id
                                            }
                                            className="
                                                border-t
                                                hover:bg-slate-50
                                            "
                                        >


                                            {/* =====================
                                                PRESCRIPTION
                                            ===================== */}

                                            <td className="p-4">

                                                <span
                                                    className="
                                                        font-medium
                                                        text-gray-800
                                                    "
                                                >

                                                    {
                                                        prescription
                                                            .prescriptionNumber ||

                                                        `RX-${prescription._id.slice(-6)}`
                                                    }

                                                </span>

                                            </td>


                                            {/* =====================
                                                PATIENT
                                            ===================== */}

                                            <td>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    "
                                                >

                                                    <User
                                                        size={18}
                                                        className="
                                                            text-gray-400
                                                        "
                                                    />


                                                    <div>

                                                        <p
                                                            className="
                                                                font-medium
                                                            "
                                                        >

                                                            {
                                                                patientName(
                                                                    prescription.patient
                                                                )
                                                            }

                                                        </p>


                                                        <p
                                                            className="
                                                                text-xs
                                                                text-gray-500
                                                            "
                                                        >

                                                            {
                                                                prescription
                                                                    .patient
                                                                    ?.patientId ||
                                                                ""
                                                            }

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* =====================
                                                DOCTOR
                                            ===================== */}

                                            <td>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    "
                                                >

                                                    <Stethoscope
                                                        size={18}
                                                        className="
                                                            text-gray-400
                                                        "
                                                    />


                                                    <div>

                                                        <p
                                                            className="
                                                                font-medium
                                                            "
                                                        >

                                                            {
                                                                doctorName(
                                                                    prescription.doctor
                                                                )
                                                            }

                                                        </p>


                                                        <p
                                                            className="
                                                                text-xs
                                                                text-gray-500
                                                            "
                                                        >

                                                            {
                                                                prescription
                                                                    .doctor
                                                                    ?.specialization ||
                                                                ""
                                                            }

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* =====================
                                                DATE
                                            ===================== */}

                                            <td>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    "
                                                >

                                                    <CalendarDays
                                                        size={16}
                                                        className="
                                                            text-gray-400
                                                        "
                                                    />


                                                    {
                                                        formatDate(
                                                            prescription.createdAt
                                                        )
                                                    }

                                                </div>

                                            </td>


                                            {/* =====================
                                                MEDICINES
                                            ===================== */}

                                            <td>

                                                <span
                                                    className="
                                                        inline-flex
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        bg-blue-100
                                                        text-blue-700
                                                        text-sm
                                                    "
                                                >

                                                    {
                                                        prescription
                                                            .medicines
                                                            ?.length || 0
                                                    }

                                                    {" "}

                                                    Medicines

                                                </span>

                                            </td>


                                            {/* =====================
                                                ACTION
                                            ===================== */}

                                            <td>

                                                <div
                                                    className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    "
                                                >

                                                    {/* VIEW */}

                                                    <button
                                                        type="button"
                                                        className="
                                                            p-2
                                                            rounded-lg
                                                            bg-blue-50
                                                            text-blue-600
                                                            hover:bg-blue-100
                                                        "
                                                        title="
                                                            View Prescription
                                                        "
                                                    >

                                                        <Eye
                                                            size={18}
                                                        />

                                                    </button>


                                                    {/* PRINT */}

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            printPrescription(
                                                                prescription._id
                                                            )
                                                        }
                                                        className="
                                                            p-2
                                                            rounded-lg
                                                            bg-green-50
                                                            text-green-600
                                                            hover:bg-green-100
                                                        "
                                                        title="
                                                            Print Prescription
                                                        "
                                                    >

                                                        <Printer
                                                            size={18}
                                                        />

                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    )
                                )

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};


export default Prescriptions;