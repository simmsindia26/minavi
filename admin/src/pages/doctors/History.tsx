import {
    useCallback,
    useEffect,
    useState
} from "react";

import api from "../../api/axios";

import toast from "react-hot-toast";

import {
    CalendarDays,
    Clock,
    Printer,
    User,
    Stethoscope,
    RefreshCw,
    Eye,
    X
} from "lucide-react";


/* =========================================================
   TYPES
========================================================= */

interface Patient {

    _id?: string;

    patientId?: string;

    firstName?: string;

    lastName?: string;

    mobile?: string;

    age?: number;

    gender?: string;

    bloodGroup?: string;

}


interface Appointment {

    _id?: string;

    appointmentNumber?: string;

    tokenNumber?: number;

    appointmentDate?: string;

    appointmentTime?: string;

    consultationType?: string;

    priority?: string;

    status?: string;

}


interface Medicine {

    medicineName?: string;

    strength?: string;

    dosage?: string;

    frequency?: string;

    duration?: string;

    route?: string;

    foodTiming?: string;

    instructions?: string;

}


interface Prescription {

    _id?: string;

    prescriptionNo?: string;

    consultation?: string;

    diagnosis?: string[];

    medicines?: Medicine[];

    advice?: string;

    labTests?: string[];

    followUpDate?: string;

    notes?: string;

    createdAt?: string;

}


interface Consultation {

    _id: string;

    consultationNumber?: string;

    consultationCount?: number;

    createdAt?: string;

    completedAt?: string;


    /* ==========================================
       Clinical Information
    ========================================== */

    diagnosis?: string | string[];

    chiefComplaint?: string;

    presentIllness?: string;

    pastHistory?: string;

    familyHistory?: string;

    examination?: string;

    notes?: string;

    advice?: string;


    /* ==========================================
       Follow Up
    ========================================== */

    followUpDate?: string;


    /* ==========================================
       Status
    ========================================== */

    status?: string;


    /* ==========================================
       Relations
    ========================================== */

    patient?: Patient;

    appointment?: Appointment;

    prescription?: Prescription | null;


    /* ==========================================
       Vitals
    ========================================== */

    vitals?: {

        height?: number;

        weight?: number;

        bmi?: number;

        temperature?: number;

        pulse?: number;

        respiration?: number;

        bloodPressure?: string;

        spo2?: number;

    };

}


/* =========================================================
   DATE FORMAT
========================================================= */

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


/* =========================================================
   DIAGNOSIS FORMAT

   Consultation diagnosis = string

   Prescription diagnosis = string[]
========================================================= */

const formatDiagnosis = (
    diagnosis?:
        | string
        | string[]
        | null
) => {

    if (!diagnosis) {

        return "-";

    }


    if (
        Array.isArray(diagnosis)
    ) {

        return diagnosis
            .filter(Boolean)
            .join(", ") || "-";

    }


    return diagnosis;

};


/* =========================================================
   PATIENT NAME
========================================================= */

const getPatientName = (
    patient?: Patient
) => {

    if (!patient) {

        return "Unknown Patient";

    }


    const name =
        [
            patient.firstName,
            patient.lastName
        ]
            .filter(Boolean)
            .join(" ");


    return (
        name ||
        patient.patientId ||
        "Unknown Patient"
    );

};


/* =========================================================
   COMPONENT
========================================================= */

const DoctorHistory = () => {

    const [
        consultations,
        setConsultations
    ] = useState<Consultation[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        refreshing,
        setRefreshing
    ] = useState(false);


    /* =====================================================
       SELECTED CONSULTATION
    ===================================================== */

    const [
        selectedConsultation,
        setSelectedConsultation
    ] = useState<Consultation | null>(
        null
    );


    /* =====================================================
       LOAD HISTORY
    ===================================================== */

    const loadHistory = useCallback(
        async (
            initial = true
        ) => {

            try {

                if (initial) {

                    setLoading(true);

                } else {

                    setRefreshing(true);

                }


                const response =
                    await api.get(
                        "/doctor/history"
                    );


                const data =
                    response.data?.data;


                if (
                    Array.isArray(data)
                ) {

                    setConsultations(
                        data
                    );

                } else {

                    setConsultations([]);

                }

            }

            catch (error: any) {

                console.error(
                    "History error:",
                    error
                );


                toast.error(
                    error?.response?.data?.message ||
                    "Unable to load consultation history"
                );

            }

            finally {

                setLoading(false);

                setRefreshing(false);

            }

        },
        []
    );


    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    useEffect(() => {

        loadHistory();

    }, [
        loadHistory
    ]);


    /* =====================================================
       PRINT PRESCRIPTION
    ===================================================== */

    const printPrescription = async (
        prescriptionId?: string
    ) => {

        if (!prescriptionId) {

            toast.error(
                "Prescription not available"
            );

            return;

        }


        try {

            toast.loading(
                "Preparing prescription...",
                {
                    id:
                        "prescription-print"
                }
            );


            const response =
                await api.get(
                    `/prescriptions/${prescriptionId}/print`,
                    {
                        responseType: "text"
                    }
                );


            const html =
                response.data;


            if (!html) {

                throw new Error(
                    "Empty prescription response"
                );

            }


            const blob =
                new Blob(
                    [html],
                    {
                        type: "text/html"
                    }
                );


            const url =
                URL.createObjectURL(
                    blob
                );


            const printWindow =
                window.open(
                    url,
                    "_blank"
                );


            if (!printWindow) {

                URL.revokeObjectURL(
                    url
                );


                toast.error(
                    "Please allow popups for this website",
                    {
                        id:
                            "prescription-print"
                    }
                );

                return;

            }


            toast.success(
                "Prescription ready",
                {
                    id:
                        "prescription-print"
                }
            );


            setTimeout(() => {

                URL.revokeObjectURL(
                    url
                );

            }, 10000);

        }

        catch (error: any) {

            console.error(
                "Print prescription error:",
                error
            );


            toast.error(

                error?.response?.data?.message ||
                "Unable to print prescription",

                {
                    id:
                        "prescription-print"
                }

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
                        border-gray-200
                        border-t-blue-600
                        rounded-full
                        animate-spin
                        mx-auto
                    " />

                    <p className="
                        mt-4
                        text-gray-500
                    ">

                        Loading consultation history...

                    </p>

                </div>

            </div>

        );

    }


    /* =====================================================
       PAGE
    ===================================================== */

    return (

        <div className="space-y-6">


            {/* =================================================
               HEADER
            ================================================= */}

            <div className="
                flex
                items-center
                justify-between
            ">

                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                        text-gray-900
                    ">

                        Consultation History

                    </h1>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        Previous completed consultations

                    </p>

                </div>


                <button
                    type="button"
                    onClick={() =>
                        loadHistory(false)
                    }
                    disabled={refreshing}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        rounded-lg
                        border
                        border-gray-200
                        bg-white
                        hover:bg-gray-50
                        text-gray-700
                        disabled:opacity-50
                    "
                >

                    <RefreshCw
                        size={17}
                        className={
                            refreshing
                                ? "animate-spin"
                                : ""
                        }
                    />

                    Refresh

                </button>

            </div>


            {/* =================================================
               SUMMARY
            ================================================= */}

            <div className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-4
            ">


                {/* Completed */}

                <div className="
                    bg-white
                    rounded-xl
                    border
                    border-gray-100
                    p-5
                    shadow-sm
                ">

                    <div className="
                        flex
                        items-center
                        gap-3
                    ">

                        <div className="
                            w-11
                            h-11
                            rounded-lg
                            bg-blue-50
                            text-blue-600
                            flex
                            items-center
                            justify-center
                        ">

                            <Stethoscope
                                size={22}
                            />

                        </div>


                        <div>

                            <p className="
                                text-sm
                                text-gray-500
                            ">

                                Completed Consultations

                            </p>


                            <p className="
                                text-2xl
                                font-bold
                            ">

                                {
                                    consultations.length
                                }

                            </p>

                        </div>

                    </div>

                </div>


                {/* Follow Ups */}

                <div className="
                    bg-white
                    rounded-xl
                    border
                    border-gray-100
                    p-5
                    shadow-sm
                ">

                    <div className="
                        flex
                        items-center
                        gap-3
                    ">

                        <div className="
                            w-11
                            h-11
                            rounded-lg
                            bg-green-50
                            text-green-600
                            flex
                            items-center
                            justify-center
                        ">

                            <CalendarDays
                                size={22}
                            />

                        </div>


                        <div>

                            <p className="
                                text-sm
                                text-gray-500
                            ">

                                Follow Ups

                            </p>


                            <p className="
                                text-2xl
                                font-bold
                            ">

                                {
                                    consultations.filter(
                                        item =>
                                            Boolean(
                                                item.followUpDate
                                            )
                                    ).length
                                }

                            </p>

                        </div>

                    </div>

                </div>


                {/* Prescriptions */}

                <div className="
                    bg-white
                    rounded-xl
                    border
                    border-gray-100
                    p-5
                    shadow-sm
                ">

                    <div className="
                        flex
                        items-center
                        gap-3
                    ">

                        <div className="
                            w-11
                            h-11
                            rounded-lg
                            bg-purple-50
                            text-purple-600
                            flex
                            items-center
                            justify-center
                        ">

                            <Printer
                                size={22}
                            />

                        </div>


                        <div>

                            <p className="
                                text-sm
                                text-gray-500
                            ">

                                Prescriptions

                            </p>


                            <p className="
                                text-2xl
                                font-bold
                            ">

                                {
                                    consultations.filter(
                                        item =>
                                            Boolean(
                                                item.prescription?._id
                                            )
                                    ).length
                                }

                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* =================================================
               TABLE
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                shadow-sm
                border
                border-gray-100
                overflow-hidden
            ">

                <div className="overflow-x-auto">

                    <table className="w-full">


                        <thead className="
                            bg-slate-100
                        ">

                            <tr>

                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                    whitespace-nowrap
                                ">

                                    Date

                                </th>


                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                ">

                                    Patient

                                </th>


                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                ">

                                    Diagnosis

                                </th>


                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                ">

                                    Medicines

                                </th>


                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                ">

                                    Follow Up

                                </th>


                                <th className="
                                    p-4
                                    text-left
                                    text-sm
                                    font-semibold
                                    text-gray-700
                                ">

                                    Actions

                                </th>

                            </tr>

                        </thead>


                        <tbody>


                            {
                                consultations.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan={6}
                                            className="
                                                p-12
                                                text-center
                                            "
                                        >

                                            <Stethoscope
                                                size={45}
                                                className="
                                                    text-gray-300
                                                    mx-auto
                                                "
                                            />


                                            <h3 className="
                                                mt-4
                                                text-lg
                                                font-semibold
                                                text-gray-700
                                            ">

                                                No Consultation History

                                            </h3>


                                            <p className="
                                                mt-1
                                                text-sm
                                                text-gray-500
                                            ">

                                                Completed consultations
                                                will appear here.

                                            </p>

                                        </td>

                                    </tr>

                                ) : (

                                    consultations.map(
                                        (item) => (

                                            <tr
                                                key={
                                                    item._id
                                                }
                                                className="
                                                    border-t
                                                    hover:bg-gray-50
                                                "
                                            >


                                                {/* =====================
                                                   DATE
                                                ===================== */}

                                                <td className="p-4">

                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    ">

                                                        <CalendarDays
                                                            size={16}
                                                            className="
                                                                text-blue-600
                                                            "
                                                        />

                                                        <span className="
                                                            text-sm
                                                            text-gray-700
                                                            whitespace-nowrap
                                                        ">

                                                            {
                                                                formatDate(
                                                                    item.createdAt
                                                                )
                                                            }

                                                        </span>

                                                    </div>


                                                    {
                                                        item.appointment
                                                            ?.appointmentTime && (

                                                            <div className="
                                                                flex
                                                                items-center
                                                                gap-2
                                                                mt-1
                                                                text-xs
                                                                text-gray-400
                                                            ">

                                                                <Clock
                                                                    size={13}
                                                                />

                                                                {
                                                                    item
                                                                        .appointment
                                                                        .appointmentTime
                                                                }

                                                            </div>

                                                        )
                                                    }

                                                </td>


                                                {/* =====================
                                                   PATIENT
                                                ===================== */}

                                                <td className="p-4">

                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-3
                                                    ">

                                                        <div className="
                                                            w-9
                                                            h-9
                                                            rounded-full
                                                            bg-blue-50
                                                            text-blue-600
                                                            flex
                                                            items-center
                                                            justify-center
                                                        ">

                                                            <User
                                                                size={17}
                                                            />

                                                        </div>


                                                        <div>

                                                            <p className="
                                                                font-medium
                                                                text-gray-800
                                                            ">

                                                                {
                                                                    getPatientName(
                                                                        item.patient
                                                                    )
                                                                }

                                                            </p>


                                                            {
                                                                item.patient
                                                                    ?.patientId && (

                                                                    <p className="
                                                                        text-xs
                                                                        text-gray-400
                                                                    ">

                                                                        ID:{" "}

                                                                        {
                                                                            item.patient
                                                                                .patientId
                                                                        }

                                                                    </p>

                                                                )
                                                            }

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* =====================
                                                   DIAGNOSIS
                                                ===================== */}

                                                <td className="
                                                    p-4
                                                    text-sm
                                                    text-gray-700
                                                    max-w-xs
                                                ">

                                                    {
                                                        formatDiagnosis(
                                                            item.diagnosis
                                                        )
                                                    }

                                                </td>


                                                {/* =====================
                                                   MEDICINES
                                                ===================== */}

                                                <td className="p-4">

                                                    {
                                                        item.prescription
                                                            ?.medicines
                                                            ?.length ? (

                                                            <span className="
                                                                inline-flex
                                                                items-center
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                bg-blue-50
                                                                text-blue-700
                                                                text-sm
                                                                font-medium
                                                            ">

                                                                {
                                                                    item
                                                                        .prescription
                                                                        .medicines
                                                                        .length
                                                                }

                                                                {" "}

                                                                {
                                                                    item
                                                                        .prescription
                                                                        .medicines
                                                                        .length === 1
                                                                        ? "Medicine"
                                                                        : "Medicines"
                                                                }

                                                            </span>

                                                        ) : (

                                                            <span className="
                                                                text-sm
                                                                text-gray-400
                                                            ">

                                                                None

                                                            </span>

                                                        )
                                                    }

                                                </td>


                                                {/* =====================
                                                   FOLLOW UP
                                                ===================== */}

                                                <td className="p-4">

                                                    {
                                                        item.followUpDate ? (

                                                            <span className="
                                                                inline-flex
                                                                items-center
                                                                gap-2
                                                                px-3
                                                                py-1.5
                                                                rounded-lg
                                                                bg-green-50
                                                                text-green-700
                                                                text-sm
                                                                font-medium
                                                                whitespace-nowrap
                                                            ">

                                                                <Clock
                                                                    size={15}
                                                                />

                                                                {
                                                                    formatDate(
                                                                        item.followUpDate
                                                                    )
                                                                }

                                                            </span>

                                                        ) : (

                                                            <span className="
                                                                text-sm
                                                                text-gray-400
                                                            ">

                                                                No follow-up

                                                            </span>

                                                        )
                                                    }

                                                </td>


                                                {/* =====================
                                                   ACTIONS
                                                ===================== */}

                                                <td className="p-4">

                                                    <div className="
                                                        flex
                                                        items-center
                                                        gap-2
                                                    ">


                                                        {/* VIEW */}

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedConsultation(
                                                                    item
                                                                )
                                                            }
                                                            className="
                                                                inline-flex
                                                                items-center
                                                                gap-2
                                                                px-3
                                                                py-2
                                                                rounded-lg
                                                                bg-gray-100
                                                                hover:bg-gray-200
                                                                text-gray-700
                                                                text-sm
                                                                font-medium
                                                            "
                                                        >

                                                            <Eye
                                                                size={16}
                                                            />

                                                            View

                                                        </button>


                                                        {/* PRINT */}

                                                        {
                                                            item.prescription
                                                                ?._id && (

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        printPrescription(
                                                                            item
                                                                                .prescription
                                                                                ?._id
                                                                        )
                                                                    }
                                                                    className="
                                                                        inline-flex
                                                                        items-center
                                                                        gap-2
                                                                        px-3
                                                                        py-2
                                                                        rounded-lg
                                                                        bg-blue-600
                                                                        hover:bg-blue-700
                                                                        text-white
                                                                        text-sm
                                                                        font-medium
                                                                    "
                                                                >

                                                                    <Printer
                                                                        size={16}
                                                                    />

                                                                    Print

                                                                </button>

                                                            )
                                                        }

                                                    </div>

                                                </td>

                                            </tr>

                                        )

                                    )

                                )
                            }

                        </tbody>

                    </table>

                </div>

            </div>


            {/* =================================================
               VIEW CONSULTATION MODAL
            ================================================= */}

            {
                selectedConsultation && (

                    <div className="
                        fixed
                        inset-0
                        z-50
                        bg-black/50
                        flex
                        items-center
                        justify-center
                        p-4
                    ">

                        <div className="
                            bg-white
                            rounded-2xl
                            shadow-2xl
                            w-full
                            max-w-5xl
                            max-h-[90vh]
                            overflow-hidden
                        ">


                            {/* =================================
                               MODAL HEADER
                            ================================= */}

                            <div className="
                                px-6
                                py-4
                                border-b
                                flex
                                items-center
                                justify-between
                            ">

                                <div>

                                    <h2 className="
                                        text-xl
                                        font-bold
                                        text-gray-900
                                    ">

                                        Consultation Details

                                    </h2>


                                    <p className="
                                        text-sm
                                        text-gray-500
                                        mt-1
                                    ">

                                        {
                                            selectedConsultation
                                                .consultationNumber ||
                                            "-"
                                        }

                                    </p>

                                </div>


                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedConsultation(
                                            null
                                        )
                                    }
                                    className="
                                        p-2
                                        rounded-lg
                                        hover:bg-gray-100
                                        text-gray-500
                                    "
                                >

                                    <X
                                        size={20}
                                    />

                                </button>

                            </div>


                            {/* =================================
                               MODAL CONTENT
                            ================================= */}

                            <div className="
                                p-6
                                overflow-y-auto
                                max-h-[75vh]
                                space-y-6
                            ">


                                {/* =================================
                                   PATIENT INFORMATION
                                ================================= */}

                                <div className="
                                    bg-slate-50
                                    rounded-xl
                                    p-5
                                ">

                                    <h3 className="
                                        font-semibold
                                        text-gray-900
                                        mb-4
                                    ">

                                        Patient Information

                                    </h3>


                                    <div className="
                                        grid
                                        grid-cols-1
                                        md:grid-cols-3
                                        gap-4
                                    ">


                                        <Detail
                                            label="Patient"
                                            value={
                                                getPatientName(
                                                    selectedConsultation
                                                        .patient
                                                )
                                            }
                                        />


                                        <Detail
                                            label="Patient ID"
                                            value={
                                                selectedConsultation
                                                    .patient
                                                    ?.patientId
                                            }
                                        />


                                        <Detail
                                            label="Mobile"
                                            value={
                                                selectedConsultation
                                                    .patient
                                                    ?.mobile
                                            }
                                        />


                                        <Detail
                                            label="Age"
                                            value={
                                                selectedConsultation
                                                    .patient
                                                    ?.age
                                                    ?.toString()
                                            }
                                        />


                                        <Detail
                                            label="Gender"
                                            value={
                                                selectedConsultation
                                                    .patient
                                                    ?.gender
                                            }
                                        />


                                        <Detail
                                            label="Blood Group"
                                            value={
                                                selectedConsultation
                                                    .patient
                                                    ?.bloodGroup
                                            }
                                        />

                                    </div>

                                </div>


                                {/* =================================
                                   APPOINTMENT
                                ================================= */}

                                <div>

                                    <h3 className="
                                        font-semibold
                                        text-gray-900
                                        mb-4
                                    ">

                                        Appointment

                                    </h3>


                                    <div className="
                                        grid
                                        grid-cols-1
                                        md:grid-cols-4
                                        gap-4
                                    ">


                                        <Detail
                                            label="Appointment No"
                                            value={
                                                selectedConsultation
                                                    .appointment
                                                    ?.appointmentNumber
                                            }
                                        />


                                        <Detail
                                            label="Token"
                                            value={
                                                selectedConsultation
                                                    .appointment
                                                    ?.tokenNumber
                                                    ?.toString()
                                            }
                                        />


                                        <Detail
                                            label="Time"
                                            value={
                                                selectedConsultation
                                                    .appointment
                                                    ?.appointmentTime
                                            }
                                        />


                                        <Detail
                                            label="Type"
                                            value={
                                                selectedConsultation
                                                    .appointment
                                                    ?.consultationType
                                            }
                                        />

                                    </div>

                                </div>


                                {/* =================================
                                   VITALS
                                ================================= */}

                                {
                                    selectedConsultation
                                        .vitals && (

                                        <div>

                                            <h3 className="
                                                font-semibold
                                                text-gray-900
                                                mb-4
                                            ">

                                                Vitals

                                            </h3>


                                            <div className="
                                                grid
                                                grid-cols-2
                                                md:grid-cols-4
                                                gap-3
                                            ">

                                                <Vital
                                                    label="Height"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.height
                                                    }
                                                    unit="cm"
                                                />


                                                <Vital
                                                    label="Weight"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.weight
                                                    }
                                                    unit="kg"
                                                />


                                                <Vital
                                                    label="BMI"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.bmi
                                                    }
                                                />


                                                <Vital
                                                    label="Temperature"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.temperature
                                                    }
                                                    unit="°F"
                                                />


                                                <Vital
                                                    label="Pulse"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.pulse
                                                    }
                                                    unit="bpm"
                                                />


                                                <Vital
                                                    label="Respiration"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.respiration
                                                    }
                                                    unit="/min"
                                                />


                                                <Vital
                                                    label="Blood Pressure"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.bloodPressure
                                                    }
                                                    unit="mmHg"
                                                />


                                                <Vital
                                                    label="SpO₂"
                                                    value={
                                                        selectedConsultation
                                                            .vitals
                                                            ?.spo2
                                                    }
                                                    unit="%"
                                                />

                                            </div>

                                        </div>

                                    )
                                }


                                {/* =================================
                                   CLINICAL INFORMATION
                                ================================= */}

                                <div>

                                    <h3 className="
                                        font-semibold
                                        text-gray-900
                                        mb-4
                                    ">

                                        Clinical Information

                                    </h3>


                                    <div className="
                                        grid
                                        grid-cols-1
                                        md:grid-cols-2
                                        gap-4
                                    ">


                                        <Detail
                                            label="Chief Complaint"
                                            value={
                                                selectedConsultation
                                                    .chiefComplaint
                                            }
                                        />


                                        <Detail
                                            label="Diagnosis"
                                            value={
                                                formatDiagnosis(
                                                    selectedConsultation
                                                        .diagnosis
                                                )
                                            }
                                        />


                                        <Detail
                                            label="Present Illness"
                                            value={
                                                selectedConsultation
                                                    .presentIllness
                                            }
                                        />


                                        <Detail
                                            label="Past History"
                                            value={
                                                selectedConsultation
                                                    .pastHistory
                                            }
                                        />


                                        <Detail
                                            label="Family History"
                                            value={
                                                selectedConsultation
                                                    .familyHistory
                                            }
                                        />


                                        <Detail
                                            label="Examination"
                                            value={
                                                selectedConsultation
                                                    .examination
                                            }
                                        />

                                    </div>

                                </div>


                                {/* =================================
                                   NOTES
                                ================================= */}

                                {
                                    selectedConsultation.notes && (

                                        <Detail
                                            label="Doctor Notes"
                                            value={
                                                selectedConsultation
                                                    .notes
                                            }
                                        />

                                    )
                                }


                                {/* =================================
                                   ADVICE
                                ================================= */}

                                <Detail
                                    label="Doctor's Advice"
                                    value={
                                        selectedConsultation
                                            .advice
                                    }
                                />


                                {/* =================================
                                   FOLLOW UP
                                ================================= */}

                                <div className="
                                    bg-green-50
                                    border
                                    border-green-100
                                    rounded-xl
                                    p-5
                                ">

                                    <div className="
                                        flex
                                        items-center
                                        gap-3
                                    ">

                                        <CalendarDays
                                            size={22}
                                            className="
                                                text-green-600
                                            "
                                        />


                                        <div>

                                            <p className="
                                                text-sm
                                                text-green-700
                                            ">

                                                Follow Up Date

                                            </p>


                                            <p className="
                                                text-lg
                                                font-semibold
                                                text-green-800
                                                mt-1
                                            ">

                                                {
                                                    selectedConsultation
                                                        .followUpDate
                                                        ? formatDate(
                                                            selectedConsultation
                                                                .followUpDate
                                                        )
                                                        : "No follow-up scheduled"
                                                }

                                            </p>

                                        </div>

                                    </div>

                                </div>


                                {/* =================================
                                   PRESCRIPTION
                                ================================= */}

                                {
                                    selectedConsultation
                                        .prescription && (

                                        <div>

                                            <div className="
                                                flex
                                                items-center
                                                justify-between
                                                mb-4
                                            ">

                                                <div>

                                                    <h3 className="
                                                        font-semibold
                                                        text-gray-900
                                                    ">

                                                        Prescription

                                                    </h3>


                                                    {
                                                        selectedConsultation
                                                            .prescription
                                                            .prescriptionNo && (

                                                            <p className="
                                                                text-sm
                                                                text-gray-500
                                                                mt-1
                                                            ">

                                                                {
                                                                    selectedConsultation
                                                                        .prescription
                                                                        .prescriptionNo
                                                                }

                                                            </p>

                                                        )
                                                    }

                                                </div>


                                                {
                                                    selectedConsultation
                                                        .prescription
                                                        ?._id && (

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                printPrescription(
                                                                    selectedConsultation
                                                                        .prescription
                                                                        ?._id
                                                                )
                                                            }
                                                            className="
                                                                inline-flex
                                                                items-center
                                                                gap-2
                                                                px-4
                                                                py-2
                                                                rounded-lg
                                                                bg-blue-600
                                                                hover:bg-blue-700
                                                                text-white
                                                                text-sm
                                                                font-medium
                                                            "
                                                        >

                                                            <Printer
                                                                size={16}
                                                            />

                                                            Print

                                                        </button>

                                                    )
                                                }

                                            </div>


                                            <div className="
                                                border
                                                rounded-xl
                                                overflow-hidden
                                            ">


                                                {
                                                    selectedConsultation
                                                        .prescription
                                                        .medicines
                                                        ?.length ? (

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
                                                                            p-3
                                                                            text-left
                                                                            text-sm
                                                                            font-semibold
                                                                        ">

                                                                            Medicine

                                                                        </th>


                                                                        <th className="
                                                                            p-3
                                                                            text-left
                                                                            text-sm
                                                                            font-semibold
                                                                        ">

                                                                            Strength

                                                                        </th>


                                                                        <th className="
                                                                            p-3
                                                                            text-left
                                                                            text-sm
                                                                            font-semibold
                                                                        ">

                                                                            Dosage

                                                                        </th>


                                                                        <th className="
                                                                            p-3
                                                                            text-left
                                                                            text-sm
                                                                            font-semibold
                                                                        ">

                                                                            Frequency

                                                                        </th>


                                                                        <th className="
                                                                            p-3
                                                                            text-left
                                                                            text-sm
                                                                            font-semibold
                                                                        ">

                                                                            Duration

                                                                        </th>


                                                                        <th className="
                                                                            p-3
                                                                            text-left
                                                                            text-sm
                                                                            font-semibold
                                                                        ">

                                                                            Food Timing

                                                                        </th>

                                                                    </tr>

                                                                </thead>


                                                                <tbody>

                                                                    {
                                                                        selectedConsultation
                                                                            .prescription
                                                                            .medicines
                                                                            .map(
                                                                                (
                                                                                    medicine,
                                                                                    index
                                                                                ) => (

                                                                                    <tr
                                                                                        key={
                                                                                            index
                                                                                        }
                                                                                        className="
                                                                                            border-t
                                                                                        "
                                                                                    >

                                                                                        <td className="p-3">

                                                                                            {
                                                                                                medicine
                                                                                                    .medicineName ||
                                                                                                "-"
                                                                                            }

                                                                                        </td>


                                                                                        <td className="p-3">

                                                                                            {
                                                                                                medicine
                                                                                                    .strength ||
                                                                                                "-"
                                                                                            }

                                                                                        </td>


                                                                                        <td className="p-3">

                                                                                            {
                                                                                                medicine
                                                                                                    .dosage ||
                                                                                                "-"
                                                                                            }

                                                                                        </td>


                                                                                        <td className="p-3">

                                                                                            {
                                                                                                medicine
                                                                                                    .frequency ||
                                                                                                "-"
                                                                                            }

                                                                                        </td>


                                                                                        <td className="p-3">

                                                                                            {
                                                                                                medicine
                                                                                                    .duration ||
                                                                                                "-"
                                                                                            }

                                                                                        </td>


                                                                                        <td className="p-3">

                                                                                            {
                                                                                                medicine
                                                                                                    .foodTiming ||
                                                                                                "-"
                                                                                            }

                                                                                        </td>

                                                                                    </tr>

                                                                                )
                                                                            )
                                                                    }

                                                                </tbody>

                                                            </table>

                                                        </div>

                                                    ) : (

                                                        <div className="
                                                            p-5
                                                            text-gray-500
                                                        ">

                                                            No medicines prescribed.

                                                        </div>

                                                    )

                                                }

                                            </div>


                                            {/* Prescription Advice */}

                                            {
                                                selectedConsultation
                                                    .prescription
                                                    .advice && (

                                                    <div className="
                                                        mt-4
                                                        bg-gray-50
                                                        rounded-xl
                                                        p-4
                                                    ">

                                                        <p className="
                                                            text-xs
                                                            text-gray-500
                                                            mb-1
                                                        ">

                                                            Prescription Advice

                                                        </p>


                                                        <p className="
                                                            text-sm
                                                            text-gray-800
                                                            whitespace-pre-wrap
                                                        ">

                                                            {
                                                                selectedConsultation
                                                                    .prescription
                                                                    .advice
                                                            }

                                                        </p>

                                                    </div>

                                                )
                                            }


                                            {/* Lab Tests */}

                                            {
                                                selectedConsultation
                                                    .prescription
                                                    .labTests
                                                    ?.length ? (

                                                    <div className="
                                                        mt-4
                                                        bg-gray-50
                                                        rounded-xl
                                                        p-4
                                                    ">

                                                        <p className="
                                                            text-sm
                                                            font-semibold
                                                            text-gray-800
                                                            mb-2
                                                        ">

                                                            Laboratory Tests

                                                        </p>


                                                        <ul className="
                                                            list-disc
                                                            ml-5
                                                            text-sm
                                                            text-gray-700
                                                        ">

                                                            {
                                                                selectedConsultation
                                                                    .prescription
                                                                    .labTests
                                                                    .map(
                                                                        (
                                                                            test,
                                                                            index
                                                                        ) => (

                                                                            <li
                                                                                key={
                                                                                    index
                                                                                }
                                                                            >

                                                                                {
                                                                                    test
                                                                                }

                                                                            </li>

                                                                        )
                                                                    )
                                                            }

                                                        </ul>

                                                    </div>

                                                ) : null
                                            }

                                        </div>

                                    )
                                }

                            </div>


                            {/* =================================
                               MODAL FOOTER
                            ================================= */}

                            <div className="
                                px-6
                                py-4
                                border-t
                                flex
                                justify-end
                            ">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedConsultation(
                                            null
                                        )
                                    }
                                    className="
                                        px-5
                                        py-2
                                        rounded-lg
                                        bg-gray-100
                                        hover:bg-gray-200
                                        text-gray-700
                                        font-medium
                                    "
                                >

                                    Close

                                </button>

                            </div>

                        </div>

                    </div>

                )
            }

        </div>

    );

};


/* =========================================================
   DETAIL COMPONENT
========================================================= */

const Detail = ({
    label,
    value
}: {
    label: string;
    value?: string | null;
}) => {

    return (

        <div className="
            bg-gray-50
            rounded-lg
            p-4
        ">

            <p className="
                text-xs
                text-gray-500
                mb-1
            ">

                {label}

            </p>


            <p className="
                text-sm
                text-gray-800
                whitespace-pre-wrap
                break-words
            ">

                {value || "-"}

            </p>

        </div>

    );

};


/* =========================================================
   VITAL COMPONENT
========================================================= */

const Vital = ({
    label,
    value,
    unit
}: {
    label: string;
    value?: string | number;
    unit?: string;
}) => {

    return (

        <div className="
            border
            border-gray-200
            rounded-lg
            p-3
            bg-white
        ">

            <p className="
                text-xs
                text-gray-500
            ">

                {label}

            </p>


            <p className="
                font-semibold
                text-gray-800
                mt-1
            ">

                {
                    value !== undefined &&
                    value !== null &&
                    value !== ""
                        ? value
                        : "-"
                }


                {
                    value !== undefined &&
                    value !== null &&
                    value !== "" &&
                    unit
                        ? ` ${unit}`
                        : ""
                }

            </p>

        </div>

    );

};


export default DoctorHistory;