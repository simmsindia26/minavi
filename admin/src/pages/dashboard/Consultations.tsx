import { useEffect, useState } from "react";
import {
    Search,
    CalendarDays,
    Stethoscope,
    User,
    Eye,
    Clock3,
    CheckCircle2
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";


interface Patient {
    _id?: string;
    patientId?: string;
    firstName?: string;
    lastName?: string;
    mobile?: string;
}


interface Doctor {
    _id?: string;
    doctorId?: string;
    firstName?: string;
    lastName?: string;
    specialization?: string;
}


interface Consultation {
    _id: string;
    consultationNumber?: string;
    patient?: Patient;
    doctor?: Doctor;
    appointment?: {
        appointmentNumber?: string;
        appointmentDate?: string;
        appointmentTime?: string;
    };
    diagnosis?: string;
    followUpDate?: string;
    status?: string;
    createdAt?: string;
    completedAt?: string;
}


const Consultations = () => {

    const [
        consultations,
        setConsultations
    ] = useState<Consultation[]>([]);


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        status,
        setStatus
    ] = useState("ALL");


    /* ==========================================
       LOAD CONSULTATIONS
    ========================================== */

    useEffect(() => {

        loadConsultations();

    }, []);


    const loadConsultations = async () => {

        try {

            setLoading(true);

            const res =
                await api.get(
                    "/consultations"
                );


            setConsultations(
                res.data?.data || []
            );

        }

        catch (error: any) {

            console.error(error);

            toast.error(
                error.response?.data?.message ||
                "Unable to load consultations"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* ==========================================
       DATE
    ========================================== */

    const formatDate = (
        date?: string
    ) => {

        if (!date) {

            return "-";

        }

        return new Date(
            date
        ).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    /* ==========================================
       PATIENT NAME
    ========================================== */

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


    /* ==========================================
       DOCTOR NAME
    ========================================== */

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


    /* ==========================================
       FILTER
    ========================================== */

    const filtered =
        consultations.filter(
            item => {

                const patient =
                    patientName(
                        item.patient
                    ).toLowerCase();


                const doctor =
                    doctorName(
                        item.doctor
                    ).toLowerCase();


                const number =
                    (
                        item.consultationNumber ||
                        ""
                    ).toLowerCase();


                const searchMatch =
                    patient.includes(
                        search.toLowerCase()
                    ) ||

                    doctor.includes(
                        search.toLowerCase()
                    ) ||

                    number.includes(
                        search.toLowerCase()
                    );


                const statusMatch =
                    status === "ALL" ||
                    item.status === status;


                return (
                    searchMatch &&
                    statusMatch
                );

            }
        );


    /* ==========================================
       STATUS
    ========================================== */

    const statusBadge = (
        value?: string
    ) => {

        if (
            value === "COMPLETED"
        ) {

            return (
                <span
                    className="
                        inline-flex
                        items-center
                        gap-1
                        px-3
                        py-1
                        rounded-full
                        bg-green-100
                        text-green-700
                        text-xs
                        font-medium
                    "
                >

                    <CheckCircle2 size={14} />

                    Completed

                </span>
            );

        }


        if (
            value === "IN_PROGRESS"
        ) {

            return (
                <span
                    className="
                        inline-flex
                        items-center
                        gap-1
                        px-3
                        py-1
                        rounded-full
                        bg-blue-100
                        text-blue-700
                        text-xs
                        font-medium
                    "
                >

                    <Clock3 size={14} />

                    In Progress

                </span>
            );

        }


        return (
            <span
                className="
                    px-3
                    py-1
                    rounded-full
                    bg-gray-100
                    text-gray-600
                    text-xs
                    font-medium
                "
            >

                {value || "Pending"}

            </span>
        );

    };


    return (

        <div className="space-y-6">

            {/* ======================================
                HEADER
            ====================================== */}

            <div>

                <h1 className="text-3xl font-bold">

                    Consultations

                </h1>

                <p className="text-gray-500 mt-1">

                    Manage all patient consultations

                </p>

            </div>


            {/* ======================================
                FILTERS
            ====================================== */}

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow
                    p-4
                    flex
                    flex-col
                    md:flex-row
                    gap-4
                "
            >

                <div className="relative flex-1">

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
                        value={search}
                        onChange={e =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="
                            Search patient, doctor or consultation...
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


                <select
                    value={status}
                    onChange={e =>
                        setStatus(
                            e.target.value
                        )
                    }
                    className="
                        border
                        rounded-lg
                        px-4
                        py-2.5
                        outline-none
                    "
                >

                    <option value="ALL">
                        All Status
                    </option>

                    <option value="COMPLETED">
                        Completed
                    </option>

                    <option value="IN_PROGRESS">
                        In Progress
                    </option>

                    <option value="DRAFT">
                        Draft
                    </option>

                </select>

            </div>


            {/* ======================================
                TABLE
            ====================================== */}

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
                                    Consultation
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
                                    Diagnosis
                                </th>

                                <th>
                                    Follow-up
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {loading ? (

                                <tr>

                                    <td
                                        colSpan={8}
                                        className="
                                            text-center
                                            py-12
                                            text-gray-500
                                        "
                                    >

                                        Loading consultations...

                                    </td>

                                </tr>

                            ) : filtered.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={8}
                                        className="
                                            text-center
                                            py-12
                                            text-gray-500
                                        "
                                    >

                                        No consultations found.

                                    </td>

                                </tr>

                            ) : (

                                filtered.map(
                                    consultation => (

                                        <tr
                                            key={
                                                consultation._id
                                            }
                                            className="
                                                border-t
                                                hover:bg-slate-50
                                            "
                                        >

                                            <td className="p-4">

                                                <div className="font-medium">

                                                    {
                                                        consultation
                                                            .consultationNumber ||
                                                        "-"
                                                    }

                                                </div>

                                                <div
                                                    className="
                                                        text-xs
                                                        text-gray-500
                                                    "
                                                >

                                                    {
                                                        consultation
                                                            .appointment
                                                            ?.appointmentNumber ||
                                                        ""
                                                    }

                                                </div>

                                            </td>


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

                                                        <p className="font-medium">

                                                            {
                                                                patientName(
                                                                    consultation.patient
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
                                                                consultation
                                                                    .patient
                                                                    ?.patientId ||
                                                                ""
                                                            }

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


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

                                                        <p className="font-medium">

                                                            {
                                                                doctorName(
                                                                    consultation.doctor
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
                                                                consultation
                                                                    .doctor
                                                                    ?.specialization ||
                                                                ""
                                                            }

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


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
                                                            consultation.createdAt
                                                        )
                                                    }

                                                </div>

                                            </td>


                                            <td>

                                                <span
                                                    className="
                                                        max-w-[180px]
                                                        block
                                                        truncate
                                                    "
                                                >

                                                    {
                                                        consultation.diagnosis ||
                                                        "-"
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                {
                                                    consultation.followUpDate
                                                        ? formatDate(
                                                            consultation.followUpDate
                                                        )
                                                        : "-"
                                                }

                                            </td>


                                            <td>

                                                {
                                                    statusBadge(
                                                        consultation.status
                                                    )
                                                }

                                            </td>


                                            <td>

                                                <button
                                                    type="button"
                                                    className="
                                                        p-2
                                                        rounded-lg
                                                        bg-blue-50
                                                        text-blue-600
                                                        hover:bg-blue-100
                                                    "
                                                    title="View Consultation"
                                                >

                                                    <Eye
                                                        size={18}
                                                    />

                                                </button>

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


export default Consultations;