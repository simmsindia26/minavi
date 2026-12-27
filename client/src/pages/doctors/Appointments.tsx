import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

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

interface Doctor {
    _id?: string;
    doctorId?: string;
    firstName?: string;
    lastName?: string;
}

interface Appointment {
    _id: string;

    appointmentNumber?: string;

    tokenNumber?: number;

    patient:
        | Patient
        | string;

    doctor?:
        | Doctor
        | string;

    department?: string;

    appointmentDate: string;

    appointmentTime: string;

    slot?: string;

    consultationType?:
        | "NEW"
        | "FOLLOW_UP"
        | "ONLINE"
        | "EMERGENCY"
        | string;

    priority?:
        | "NORMAL"
        | "URGENT"
        | "EMERGENCY"
        | string;

    status:
        | "BOOKED"
        | "CONFIRMED"
        | "CHECKED_IN"
        | "WAITING"
        | "IN_CONSULTATION"
        | "COMPLETED"
        | "POSTPONED"
        | "RESCHEDULED"
        | "CANCELLED"
        | "NO_SHOW"
        | string;

    source?: string;

    paymentStatus?: string;

    reason?: string;

    remarks?: string;

    consultationStartedAt?: string;

    consultationCompletedAt?: string;

    createdAt?: string;

    updatedAt?: string;
}

interface Consultation {
    _id: string;

    consultationNumber?: string;

    consultationCount?: number;

    status?: string;
}

/* =========================================================
   HELPERS
========================================================= */

const getPatientName = (
    patient: Appointment["patient"]
) => {
    if (!patient || typeof patient === "string") {
        return "Unknown Patient";
    }

    return (
        `${patient.firstName || ""} ${patient.lastName || ""}`
    ).trim() || "Unknown Patient";
};


const getPatientId = (
    patient: Appointment["patient"]
) => {
    if (!patient || typeof patient === "string") {
        return "-";
    }

    return patient.patientId || "-";
};


const getPatientAge = (
    patient: Appointment["patient"]
) => {
    if (!patient || typeof patient === "string") {
        return "-";
    }

    return patient.age !== undefined
        ? `${patient.age} yrs`
        : "-";
};


/* =========================================================
   DATE FORMAT
========================================================= */

const formatDate = (
    date?: string
) => {

    if (!date) {
        return "-";
    }

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return "-";
    }

    return parsed.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );
};


/* =========================================================
   STATUS
========================================================= */

const getStatusClass = (
    status: string
) => {

    switch (status) {

        case "BOOKED":
            return "bg-blue-100 text-blue-700";

        case "CONFIRMED":
            return "bg-indigo-100 text-indigo-700";

        case "CHECKED_IN":
            return "bg-purple-100 text-purple-700";

        case "WAITING":
            return "bg-yellow-100 text-yellow-700";

        case "IN_CONSULTATION":
            return "bg-green-100 text-green-700";

        case "COMPLETED":
            return "bg-emerald-100 text-emerald-700";

        case "POSTPONED":
        case "RESCHEDULED":
            return "bg-orange-100 text-orange-700";

        case "CANCELLED":
            return "bg-red-100 text-red-700";

        case "NO_SHOW":
            return "bg-gray-200 text-gray-700";

        default:
            return "bg-gray-100 text-gray-700";
    }
};


/* =========================================================
   COMPONENT
========================================================= */

const Appointments = () => {

    const navigate = useNavigate();

    const [
        appointments,
        setAppointments
    ] = useState<Appointment[]>([]);

    const [
        loading,
        setLoading
    ] = useState(true);

    const [
        refreshing,
        setRefreshing
    ] = useState(false);

    const [
        startingId,
        setStartingId
    ] = useState<string | null>(null);

    const [
        search,
        setSearch
    ] = useState("");

    const [
        statusFilter,
        setStatusFilter
    ] = useState("ALL");


    /* =====================================================
       LOAD APPOINTMENTS
    ===================================================== */

    const loadAppointments = useCallback(
        async (
            showLoader = true
        ) => {

            try {

                if (showLoader) {
                    setLoading(true);
                } else {
                    setRefreshing(true);
                }

                /*
                 * Doctor API
                 *
                 * Your Axios interceptor sees
                 * /doctor/... and uses doctorToken.
                 */
                const response =
                    await api.get(
                        "/doctor/appointments"
                    );

                const data =
                    response.data?.data;

                /*
                 * Backend may return:
                 *
                 * data: []
                 *
                 * or
                 *
                 * data: { appointments: [] }
                 */

                if (Array.isArray(data)) {

                    setAppointments(data);

                } else if (
                    Array.isArray(
                        data?.appointments
                    )
                ) {

                    setAppointments(
                        data.appointments
                    );

                } else {

                    setAppointments([]);
                }

            } catch (error: any) {

                console.error(
                    "Doctor appointments error:",
                    error
                );

                toast.error(
                    error.response?.data?.message ||
                    "Unable to load appointments"
                );

            } finally {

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

        loadAppointments();

    }, [
        loadAppointments
    ]);


    /* =====================================================
       START CONSULTATION
    ===================================================== */

    const startConsultation = async (
        appointmentId: string
    ) => {

        if (!appointmentId) {

            toast.error(
                "Invalid appointment"
            );

            return;
        }

        try {

            setStartingId(
                appointmentId
            );

            /*
             * IMPORTANT
             *
             * Doctor consultation endpoint:
             *
             * POST /api/doctor/consultations
             */
            const response =
                await api.post(
                    "/doctor/consultations",
                    {
                        appointmentId
                    }
                );

            const consultation:
                | Consultation
                | undefined =
                response.data?.data;

            if (
                !consultation?._id
            ) {

                toast.error(
                    "Consultation was not created"
                );

                return;
            }

            /*
             * Navigate directly to
             * the consultation page.
             */
            navigate(
                `/doctor/consultations/${consultation._id}`
            );

        } catch (error: any) {

            console.error(
                "Start consultation error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to start consultation"
            );

        } finally {

            setStartingId(null);

        }
    };


    /* =====================================================
       OPEN EXISTING CONSULTATION
    ===================================================== */

    const openConsultation = async (
        appointment: Appointment
    ) => {

        /*
         * If your backend exposes only
         * POST /doctor/consultations,
         * calling it again is safe because
         * the service checks for an existing
         * consultation for this appointment.
         */

        await startConsultation(
            appointment._id
        );
    };


    /* =====================================================
       FILTER
    ===================================================== */

    const filteredAppointments =
        appointments.filter(
            appointment => {

                const patientName =
                    getPatientName(
                        appointment.patient
                    ).toLowerCase();

                const patientId =
                    getPatientId(
                        appointment.patient
                    ).toLowerCase();

                const appointmentNumber =
                    (
                        appointment.appointmentNumber ||
                        ""
                    ).toLowerCase();

                const searchValue =
                    search
                        .trim()
                        .toLowerCase();

                const matchesSearch =
                    !searchValue ||
                    patientName.includes(
                        searchValue
                    ) ||
                    patientId.includes(
                        searchValue
                    ) ||
                    appointmentNumber.includes(
                        searchValue
                    );

                const matchesStatus =
                    statusFilter === "ALL" ||
                    appointment.status ===
                        statusFilter;

                return (
                    matchesSearch &&
                    matchesStatus
                );
            }
        );


    /* =====================================================
       SORT
    ===================================================== */

    const sortedAppointments =
        [...filteredAppointments]
            .sort(
                (a, b) => {

                    const dateA =
                        new Date(
                            `${a.appointmentDate}T${a.appointmentTime || "00:00"}`
                        ).getTime();

                    const dateB =
                        new Date(
                            `${b.appointmentDate}T${b.appointmentTime || "00:00"}`
                        ).getTime();

                    return (
                        dateA - dateB
                    );
                }
            );


    /* =====================================================
       COUNTS
    ===================================================== */

    const total =
        appointments.length;

    const waiting =
        appointments.filter(
            item =>
                item.status ===
                    "WAITING" ||
                item.status ===
                    "CHECKED_IN"
        ).length;

    const inConsultation =
        appointments.filter(
            item =>
                item.status ===
                "IN_CONSULTATION"
        ).length;

    const completed =
        appointments.filter(
            item =>
                item.status ===
                "COMPLETED"
        ).length;


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (
            <div className="p-6">

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <div className="animate-pulse">

                        <div className="h-6 bg-gray-200 rounded w-48 mx-auto mb-4" />

                        <div className="h-4 bg-gray-200 rounded w-72 mx-auto" />

                    </div>

                    <p className="text-gray-500 mt-5">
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

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Appointments
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage today's patient appointments
                        and consultations.
                    </p>

                </div>


                <button
                    type="button"
                    onClick={() =>
                        loadAppointments(false)
                    }
                    disabled={refreshing}
                    className="border border-gray-300 bg-white hover:bg-gray-50 px-5 py-2.5 rounded-lg font-medium disabled:opacity-50"
                >

                    {refreshing
                        ? "Refreshing..."
                        : "Refresh"
                    }

                </button>

            </div>


            {/* =================================================
                SUMMARY
            ================================================= */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                <SummaryCard
                    title="Total"
                    value={total}
                />

                <SummaryCard
                    title="Waiting"
                    value={waiting}
                />

                <SummaryCard
                    title="In Consultation"
                    value={inConsultation}
                />

                <SummaryCard
                    title="Completed"
                    value={completed}
                />

            </div>


            {/* =================================================
                FILTERS
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-4">

                <div className="grid md:grid-cols-2 gap-4">

                    <div>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Search Patient
                        </label>

                        <input
                            type="text"
                            value={search}
                            onChange={e =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            placeholder="Patient name, ID or appointment number"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>


                    <div>

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Status
                        </label>

                        <select
                            value={
                                statusFilter
                            }
                            onChange={e =>
                                setStatusFilter(
                                    e.target.value
                                )
                            }
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >

                            <option value="ALL">
                                All
                            </option>

                            <option value="BOOKED">
                                Booked
                            </option>

                            <option value="CONFIRMED">
                                Confirmed
                            </option>

                            <option value="CHECKED_IN">
                                Checked In
                            </option>

                            <option value="WAITING">
                                Waiting
                            </option>

                            <option value="IN_CONSULTATION">
                                In Consultation
                            </option>

                            <option value="COMPLETED">
                                Completed
                            </option>

                            <option value="POSTPONED">
                                Postponed
                            </option>

                            <option value="RESCHEDULED">
                                Rescheduled
                            </option>

                            <option value="CANCELLED">
                                Cancelled
                            </option>

                            <option value="NO_SHOW">
                                No Show
                            </option>

                        </select>

                    </div>

                </div>

            </div>


            {/* =================================================
                EMPTY
            ================================================= */}

            {sortedAppointments.length === 0 ? (

                <div className="bg-white rounded-xl shadow p-12 text-center">

                    <div className="text-5xl mb-4">
                        📅
                    </div>

                    <h2 className="text-xl font-semibold text-gray-800">
                        No appointments found
                    </h2>

                    <p className="text-gray-500 mt-2">
                        There are no appointments matching
                        your current filters.
                    </p>

                </div>

            ) : (

                /* =================================================
                   DESKTOP TABLE
                ================================================= */

                <div className="bg-white rounded-xl shadow overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-gray-50 border-b">

                                <tr>

                                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-600">
                                        Token
                                    </th>

                                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-600">
                                        Patient
                                    </th>

                                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-600">
                                        Appointment
                                    </th>

                                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-600">
                                        Type
                                    </th>

                                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-600">
                                        Priority
                                    </th>

                                    <th className="text-left px-5 py-4 text-sm font-semibold text-gray-600">
                                        Status
                                    </th>

                                    <th className="text-right px-5 py-4 text-sm font-semibold text-gray-600">
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody className="divide-y">

                                {sortedAppointments.map(
                                    appointment => {

                                        const isStarting =
                                            startingId ===
                                            appointment._id;

                                        const canStart =
                                            [
                                                "BOOKED",
                                                "CONFIRMED",
                                                "CHECKED_IN",
                                                "WAITING"
                                            ].includes(
                                                appointment.status
                                            );

                                        const inConsultation =
                                            appointment.status ===
                                            "IN_CONSULTATION";

                                        const completed =
                                            appointment.status ===
                                            "COMPLETED";

                                        const cancelled =
                                            [
                                                "CANCELLED",
                                                "NO_SHOW"
                                            ].includes(
                                                appointment.status
                                            );

                                        return (

                                            <tr
                                                key={
                                                    appointment._id
                                                }
                                                className="hover:bg-gray-50"
                                            >

                                                {/* TOKEN */}

                                                <td className="px-5 py-5">

                                                    <div className="font-bold text-gray-900">

                                                        {appointment.tokenNumber ??
                                                            "-"}

                                                    </div>

                                                    {appointment.appointmentNumber && (
                                                        <div className="text-xs text-gray-500 mt-1">

                                                            {
                                                                appointment.appointmentNumber
                                                            }

                                                        </div>
                                                    )}

                                                </td>


                                                {/* PATIENT */}

                                                <td className="px-5 py-5">

                                                    <div className="font-semibold text-gray-900">

                                                        {
                                                            getPatientName(
                                                                appointment.patient
                                                            )
                                                        }

                                                    </div>

                                                    <div className="text-sm text-gray-500 mt-1">

                                                        ID:{" "}

                                                        {
                                                            getPatientId(
                                                                appointment.patient
                                                            )
                                                        }

                                                    </div>

                                                    <div className="text-sm text-gray-500">

                                                        {
                                                            getPatientAge(
                                                                appointment.patient
                                                            )
                                                        }

                                                        {
                                                            typeof appointment.patient !==
                                                                "string" &&
                                                            appointment.patient?.gender
                                                                ? ` • ${appointment.patient.gender}`
                                                                : ""
                                                        }

                                                    </div>

                                                </td>


                                                {/* APPOINTMENT */}

                                                <td className="px-5 py-5">

                                                    <div className="font-semibold">

                                                        {
                                                            appointment.appointmentTime
                                                        }

                                                    </div>

                                                    <div className="text-sm text-gray-500">

                                                        {
                                                            formatDate(
                                                                appointment.appointmentDate
                                                            )
                                                        }

                                                    </div>

                                                    <div className="text-xs text-gray-500 mt-1">

                                                        {
                                                            appointment.department ||
                                                            "General"
                                                        }

                                                    </div>

                                                </td>


                                                {/* TYPE */}

                                                <td className="px-5 py-5">

                                                    <span className="text-sm font-medium">

                                                        {
                                                            appointment.consultationType ||
                                                            "NEW"
                                                        }

                                                    </span>

                                                </td>


                                                {/* PRIORITY */}

                                                <td className="px-5 py-5">

                                                    <span
                                                        className={
                                                            appointment.priority ===
                                                            "EMERGENCY"
                                                                ? "text-red-600 font-bold"
                                                                : appointment.priority ===
                                                                    "URGENT"
                                                                    ? "text-orange-600 font-semibold"
                                                                    : "text-gray-600"
                                                        }
                                                    >

                                                        {
                                                            appointment.priority ||
                                                            "NORMAL"
                                                        }

                                                    </span>

                                                </td>


                                                {/* STATUS */}

                                                <td className="px-5 py-5">

                                                    <span
                                                        className={`
                                                            inline-flex
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            text-xs
                                                            font-semibold
                                                            ${getStatusClass(
                                                                appointment.status
                                                            )}
                                                        `}
                                                    >

                                                        {
                                                            appointment.status
                                                        }

                                                    </span>

                                                </td>


                                                {/* ACTION */}

                                                <td className="px-5 py-5 text-right">

                                                    {canStart && (

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                startConsultation(
                                                                    appointment._id
                                                                )
                                                            }
                                                            disabled={
                                                                isStarting
                                                            }
                                                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                                                        >

                                                            {isStarting
                                                                ? "Opening..."
                                                                : "Start Consultation"
                                                            }

                                                        </button>

                                                    )}


                                                    {inConsultation && (

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openConsultation(
                                                                    appointment
                                                                )
                                                            }
                                                            disabled={
                                                                isStarting
                                                            }
                                                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                                                        >

                                                            {isStarting
                                                                ? "Opening..."
                                                                : "Continue Consultation"
                                                            }

                                                        </button>

                                                    )}


                                                    {completed && (

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openConsultation(
                                                                    appointment
                                                                )
                                                            }
                                                            disabled={
                                                                isStarting
                                                            }
                                                            className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                                                        >

                                                            {isStarting
                                                                ? "Opening..."
                                                                : "View Consultation"
                                                            }

                                                        </button>

                                                    )}


                                                    {cancelled && (

                                                        <span className="text-sm text-gray-400">
                                                            No Action
                                                        </span>

                                                    )}

                                                </td>

                                            </tr>

                                        );
                                    }
                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            )}


            {/* =================================================
                MOBILE CARDS
            ================================================= */}

            <div className="md:hidden space-y-4">

                {sortedAppointments.map(
                    appointment => {

                        const isStarting =
                            startingId ===
                            appointment._id;

                        const canStart =
                            [
                                "BOOKED",
                                "CONFIRMED",
                                "CHECKED_IN",
                                "WAITING"
                            ].includes(
                                appointment.status
                            );

                        const inConsultation =
                            appointment.status ===
                            "IN_CONSULTATION";

                        const completed =
                            appointment.status ===
                            "COMPLETED";

                        return (

                            <div
                                key={
                                    appointment._id
                                }
                                className="bg-white rounded-xl shadow p-5"
                            >

                                <div className="flex justify-between items-start gap-3">

                                    <div>

                                        <h3 className="font-bold text-lg">

                                            {
                                                getPatientName(
                                                    appointment.patient
                                                )
                                            }

                                        </h3>

                                        <p className="text-sm text-gray-500">

                                            ID:{" "}

                                            {
                                                getPatientId(
                                                    appointment.patient
                                                )
                                            }

                                        </p>

                                    </div>


                                    <span
                                        className={`
                                            px-3
                                            py-1
                                            rounded-full
                                            text-xs
                                            font-semibold
                                            ${getStatusClass(
                                                appointment.status
                                            )}
                                        `}
                                    >

                                        {
                                            appointment.status
                                        }

                                    </span>

                                </div>


                                <div className="grid grid-cols-2 gap-4 mt-5">

                                    <Info
                                        label="Token"
                                        value={
                                            appointment.tokenNumber ??
                                            "-"
                                        }
                                    />

                                    <Info
                                        label="Time"
                                        value={
                                            appointment.appointmentTime
                                        }
                                    />

                                    <Info
                                        label="Date"
                                        value={
                                            formatDate(
                                                appointment.appointmentDate
                                            )
                                        }
                                    />

                                    <Info
                                        label="Type"
                                        value={
                                            appointment.consultationType ||
                                            "NEW"
                                        }
                                    />

                                    <Info
                                        label="Department"
                                        value={
                                            appointment.department ||
                                            "General"
                                        }
                                    />

                                    <Info
                                        label="Priority"
                                        value={
                                            appointment.priority ||
                                            "NORMAL"
                                        }
                                    />

                                </div>


                                <div className="mt-5">

                                    {canStart && (

                                        <button
                                            type="button"
                                            onClick={() =>
                                                startConsultation(
                                                    appointment._id
                                                )
                                            }
                                            disabled={
                                                isStarting
                                            }
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg font-medium disabled:opacity-50"
                                        >

                                            {isStarting
                                                ? "Opening Consultation..."
                                                : "Start Consultation"
                                            }

                                        </button>

                                    )}


                                    {inConsultation && (

                                        <button
                                            type="button"
                                            onClick={() =>
                                                openConsultation(
                                                    appointment
                                                )
                                            }
                                            disabled={
                                                isStarting
                                            }
                                            className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg font-medium disabled:opacity-50"
                                        >

                                            {isStarting
                                                ? "Opening..."
                                                : "Continue Consultation"
                                            }

                                        </button>

                                    )}


                                    {completed && (

                                        <button
                                            type="button"
                                            onClick={() =>
                                                openConsultation(
                                                    appointment
                                                )
                                            }
                                            disabled={
                                                isStarting
                                            }
                                            className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-3 rounded-lg font-medium disabled:opacity-50"
                                        >

                                            {isStarting
                                                ? "Opening..."
                                                : "View Consultation"
                                            }

                                        </button>

                                    )}

                                </div>

                            </div>

                        );
                    }
                )}

            </div>

        </div>
    );
};


/* =========================================================
   SUMMARY CARD
========================================================= */

const SummaryCard = ({
    title,
    value
}: {
    title: string;
    value: number;
}) => {

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <p className="text-sm text-gray-500">
                {title}
            </p>

            <p className="text-3xl font-bold text-gray-900 mt-2">
                {value}
            </p>

        </div>
    );
};


/* =========================================================
   INFO
========================================================= */

const Info = ({
    label,
    value
}: {
    label: string;
    value: any;
}) => {

    return (

        <div>

            <p className="text-xs text-gray-500">
                {label}
            </p>

            <p className="font-semibold text-gray-800 mt-1">
                {value || "-"}
            </p>

        </div>
    );
};


export default Appointments;