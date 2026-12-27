import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

/* =========================================================
   TYPES
========================================================= */

interface MedicalHistory {
    allergies?: string[];
    chronicDiseases?: string[];
    previousSurgeries?: string[];
    currentMedications?: string[];
    familyHistory?: string;
    notes?: string;
}

interface Patient {
    _id: string;
    patientId: string;

    firstName: string;
    lastName?: string;

    gender: string;
    dob?: string;
    age?: number;

    bloodGroup?: string;
    occupation?: string;
    maritalStatus?: string;

    mobile: string;
    email?: string;

    address?: string;
    city?: string;
    state?: string;
    pincode?: string;

    emergencyContactName?: string;
    emergencyContactNumber?: string;
    emergencyRelation?: string;

    medicalHistory?: MedicalHistory;

    hasLogin?: boolean;
    mustChangePassword?: boolean;
    isActive?: boolean;
}

interface Doctor {
    _id?: string;
    doctorId?: string;
    firstName?: string;
    lastName?: string;
    specialization?: string;
    department?: string;
}

interface Appointment {
    _id: string;

    appointmentNumber?: string;
    tokenNumber?: number;

    appointmentDate: string;
    appointmentTime?: string;

    department?: string;

    consultationType?: string;
    status: string;

    doctor?: Doctor;
}

interface Vitals {
    height?: number;
    weight?: number;
    bmi?: number;
    temperature?: number;
    pulse?: number;
    respiration?: number;
    bloodPressure?: string;
    spo2?: number;
}

interface Consultation {
    _id: string;

    consultationNumber?: string;
    consultationCount?: number;

    appointment?: string | {
        _id: string;
    };

    doctor?: Doctor;

    vitals?: Vitals;

    chiefComplaint?: string;
    presentIllness?: string;
    pastHistory?: string;
    familyHistory?: string;

    examination?: string;
    diagnosis?: string;

    notes?: string;
    advice?: string;

    followUpDate?: string;

    status?: string;

    createdAt: string;
    updatedAt?: string;
}

interface Prescription {
    _id: string;

    medicines?: unknown[];

    createdAt: string;

    doctor?: {
        firstName?: string;
        lastName?: string;
    };
}

/* =========================================================
   COMPONENT
========================================================= */

const DocPatientProfile = () => {

    const { id } = useParams<{ id: string }>();

    const [patient, setPatient] =
        useState<Patient | null>(null);

    const [appointments, setAppointments] =
        useState<Appointment[]>([]);

    const [consultations, setConsultations] =
        useState<Consultation[]>([]);

    const [prescriptions, setPrescriptions] =
        useState<Prescription[]>([]);

    const [loading, setLoading] =
        useState(true);

    /* =====================================================
       LOAD PATIENT
    ===================================================== */

    useEffect(() => {

        if (!id) {
            setLoading(false);
            return;
        }

        loadPatient();

    }, [id]);


    const loadPatient = async () => {

        if (!id) return;

        try {

            setLoading(true);

            /*
             * IMPORTANT
             *
             * Every request starts with /doctor/
             * so axios selects doctorToken.
             */

            const [
                patientRes,
                appointmentRes,
                consultationRes,
                prescriptionRes
            ] = await Promise.all([

                api.get(
                    `/doctor/patients/${id}`
                ),

                api.get(
                    `/doctor/patients/${id}/appointments`
                ),

                api.get(
                    `/doctor/patients/${id}/consultations`
                ),

                api.get(
                    `/doctor/patients/${id}/prescriptions`
                )

            ]);

            setPatient(
                patientRes.data?.data || null
            );

            setAppointments(
                appointmentRes.data?.data || []
            );

            setConsultations(
                consultationRes.data?.data || []
            );

            setPrescriptions(
                prescriptionRes.data?.data || []
            );

        } catch (error: any) {

            console.error(
                "Doctor Patient Profile Error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to load patient"
            );

        } finally {

            setLoading(false);

        }

    };


    /* =====================================================
       LATEST CONSULTATION
    ===================================================== */

    const latestConsultation =
        consultations.length > 0
            ? consultations[0]
            : undefined;


    /* =====================================================
       LATEST VITALS
    ===================================================== */

    const latestVitals =
        latestConsultation?.vitals;


    /* =====================================================
       STATS
    ===================================================== */

    const stats = useMemo(() => {

        return {

            visits:
                consultations.length,

            appointments:
                appointments.length,

            prescriptions:
                prescriptions.length

        };

    }, [
        consultations.length,
        appointments.length,
        prescriptions.length
    ]);


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="p-6">

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <div className="animate-pulse">

                        Loading patient...

                    </div>

                </div>

            </div>

        );

    }


    /* =====================================================
       INVALID ID
    ===================================================== */

    if (!id) {

        return (

            <div className="p-6">

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <h2 className="text-xl font-semibold">

                        Invalid patient

                    </h2>

                    <Link
                        to="/doctor/patients"
                        className="inline-block mt-4 text-blue-600 hover:underline"
                    >
                        Back to Patients
                    </Link>

                </div>

            </div>

        );

    }


    /* =====================================================
       PATIENT NOT FOUND
    ===================================================== */

    if (!patient) {

        return (

            <div className="p-6">

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <h2 className="text-xl font-semibold">

                        Patient not found

                    </h2>

                    <p className="text-gray-500 mt-2">

                        The patient could not be loaded.

                    </p>

                    <Link
                        to="/doctor/patients"
                        className="inline-block mt-4 text-blue-600 hover:underline"
                    >
                        Back to Patients
                    </Link>

                </div>

            </div>

        );

    }


    /* =====================================================
       RETURN
    ===================================================== */

    return (

        <div className="space-y-6 pb-10">

            {/* =================================================
                TOP NAVIGATION
            ================================================= */}

            <div>

                <Link
                    to="/doctor/patients"
                    className="text-blue-600 hover:underline text-sm"
                >
                    ← Back to Patients
                </Link>

            </div>


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">

                    {/* PATIENT INFO */}

                    <div>

                        <div className="flex items-center gap-4">

                            <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-2xl font-bold">

                                {patient.firstName
                                    ?.charAt(0)
                                    ?.toUpperCase()}

                            </div>

                            <div>

                                <h1 className="text-3xl font-bold">

                                    {patient.firstName}{" "}

                                    {patient.lastName || ""}

                                </h1>

                                <p className="text-gray-500 mt-1">

                                    Patient ID:{" "}

                                    <span className="font-medium text-gray-700">

                                        {patient.patientId}

                                    </span>

                                </p>

                            </div>

                        </div>


                        <div className="flex flex-wrap gap-2 mt-4">

                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                                {patient.gender}

                            </span>

                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">

                                {patient.age != null
                                    ? `${patient.age} Years`
                                    : "Age -"}

                            </span>

                            {patient.bloodGroup && (

                                <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">

                                    {patient.bloodGroup}

                                </span>

                            )}

                            <span
                                className={
                                    patient.isActive !== false
                                        ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                                        : "bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
                                }
                            >

                                {patient.isActive !== false
                                    ? "Active"
                                    : "Inactive"}

                            </span>

                        </div>

                    </div>


                    {/* DOCTOR ACTIONS */}

                    <div className="flex flex-wrap gap-3">

                        <Link
                            to="/doctor/appointments"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                        >
                            Appointments
                        </Link>

                        {latestConsultation && (

                            <Link
                                to={`/doctor/consultations/${latestConsultation._id}`}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                            >
                                Latest Consultation
                            </Link>

                        )}

                    </div>

                </div>


                {/* BASIC DETAILS */}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-6 border-t">

                    <InfoItem
                        label="Mobile"
                        value={patient.mobile}
                    />

                    <InfoItem
                        label="Email"
                        value={patient.email || "-"}
                    />

                    <InfoItem
                        label="Date of Birth"
                        value={
                            patient.dob
                                ? formatDate(patient.dob)
                                : "-"
                        }
                    />

                    <InfoItem
                        label="Occupation"
                        value={patient.occupation || "-"}
                    />

                    <InfoItem
                        label="Marital Status"
                        value={
                            patient.maritalStatus || "-"
                        }
                    />

                    <InfoItem
                        label="Address"
                        value={
                            patient.address || "-"
                        }
                    />

                    <InfoItem
                        label="City"
                        value={
                            patient.city || "-"
                        }
                    />

                    <InfoItem
                        label="State"
                        value={
                            patient.state || "-"
                        }
                    />

                </div>

            </div>


            {/* =================================================
                STATISTICS
            ================================================= */}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                <StatCard
                    title="Total Visits"
                    value={stats.visits}
                />

                <StatCard
                    title="Appointments"
                    value={stats.appointments}
                />

                <StatCard
                    title="Prescriptions"
                    value={stats.prescriptions}
                />

                <StatCard
                    title="Patient Status"
                    value={
                        patient.isActive !== false
                            ? "Active"
                            : "Inactive"
                    }
                    valueClass={
                        patient.isActive !== false
                            ? "text-green-600"
                            : "text-red-600"
                    }
                />

            </div>


            {/* =================================================
                MEDICAL HISTORY
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="mb-6">

                    <h2 className="text-xl font-semibold">

                        Medical History

                    </h2>

                    <p className="text-gray-500 text-sm mt-1">

                        Patient medical information

                    </p>

                </div>


                <div className="grid lg:grid-cols-2 gap-6">

                    <HistoryBox
                        title="Allergies"
                        items={
                            patient.medicalHistory
                                ?.allergies ?? []
                        }
                    />

                    <HistoryBox
                        title="Chronic Diseases"
                        items={
                            patient.medicalHistory
                                ?.chronicDiseases ?? []
                        }
                    />

                    <HistoryBox
                        title="Previous Surgeries"
                        items={
                            patient.medicalHistory
                                ?.previousSurgeries ?? []
                        }
                    />

                    <HistoryBox
                        title="Current Medications"
                        items={
                            patient.medicalHistory
                                ?.currentMedications ?? []
                        }
                    />

                    <HistoryBox
                        title="Family History"
                        text={
                            patient.medicalHistory
                                ?.familyHistory || ""
                        }
                    />

                    <HistoryBox
                        title="Medical Notes"
                        text={
                            patient.medicalHistory
                                ?.notes || ""
                        }
                    />

                </div>

            </div>


            {/* =================================================
                LATEST VITALS
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="flex justify-between items-center mb-6">

                    <div>

                        <h2 className="text-xl font-semibold">

                            Latest Vitals

                        </h2>

                        <p className="text-gray-500 text-sm">

                            From the latest consultation

                        </p>

                    </div>

                    {latestConsultation && (

                        <span className="text-sm text-gray-500">

                            {formatDate(
                                latestConsultation.createdAt
                            )}

                        </span>

                    )}

                </div>


                {latestVitals ? (

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">

                        <Vital
                            label="Height"
                            value={
                                latestVitals.height != null
                                    ? `${latestVitals.height} cm`
                                    : "-"
                            }
                        />

                        <Vital
                            label="Weight"
                            value={
                                latestVitals.weight != null
                                    ? `${latestVitals.weight} kg`
                                    : "-"
                            }
                        />

                        <Vital
                            label="BMI"
                            value={
                                latestVitals.bmi != null
                                    ? String(latestVitals.bmi)
                                    : "-"
                            }
                        />

                        <Vital
                            label="Temperature"
                            value={
                                latestVitals.temperature != null
                                    ? String(latestVitals.temperature)
                                    : "-"
                            }
                        />

                        <Vital
                            label="Pulse"
                            value={
                                latestVitals.pulse != null
                                    ? `${latestVitals.pulse} bpm`
                                    : "-"
                            }
                        />

                        <Vital
                            label="Respiration"
                            value={
                                latestVitals.respiration != null
                                    ? `${latestVitals.respiration}/min`
                                    : "-"
                            }
                        />

                        <Vital
                            label="Blood Pressure"
                            value={
                                latestVitals.bloodPressure ||
                                "-"
                            }
                        />

                        <Vital
                            label="SpO₂"
                            value={
                                latestVitals.spo2 != null
                                    ? `${latestVitals.spo2}%`
                                    : "-"
                            }
                        />

                    </div>

                ) : (

                    <div className="border rounded-lg p-8 text-center text-gray-500">

                        No vitals recorded yet.

                    </div>

                )}

            </div>


            {/* =================================================
                LATEST CONSULTATION
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="flex justify-between items-center mb-6">

                    <div>

                        <h2 className="text-xl font-semibold">

                            Latest Consultation

                        </h2>

                        {latestConsultation && (

                            <p className="text-gray-500 text-sm mt-1">

                                {latestConsultation.consultationNumber ||
                                    `Consultation ${
                                        latestConsultation.consultationCount ||
                                        ""
                                    }`}

                            </p>

                        )}

                    </div>


                    {latestConsultation && (

                        <Link
                            to={`/doctor/consultations/${latestConsultation._id}`}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                        >
                            Open Consultation
                        </Link>

                    )}

                </div>


                {latestConsultation ? (

                    <div className="space-y-6">

                        <div className="grid md:grid-cols-2 gap-5">

                            <ClinicalField
                                label="Chief Complaint"
                                value={
                                    latestConsultation.chiefComplaint
                                }
                            />

                            <ClinicalField
                                label="Diagnosis"
                                value={
                                    latestConsultation.diagnosis
                                }
                            />

                            <ClinicalField
                                label="Present Illness"
                                value={
                                    latestConsultation.presentIllness
                                }
                            />

                            <ClinicalField
                                label="Examination / Observation"
                                value={
                                    latestConsultation.examination
                                }
                            />

                            <ClinicalField
                                label="Past History"
                                value={
                                    latestConsultation.pastHistory
                                }
                            />

                            <ClinicalField
                                label="Family History"
                                value={
                                    latestConsultation.familyHistory
                                }
                            />

                            <ClinicalField
                                label="Doctor Notes"
                                value={
                                    latestConsultation.notes
                                }
                            />

                            <ClinicalField
                                label="Advice"
                                value={
                                    latestConsultation.advice
                                }
                            />

                        </div>


                        {latestConsultation.followUpDate && (

                            <div className="border-t pt-4">

                                <p className="text-sm text-gray-500">

                                    Follow-up Date

                                </p>

                                <p className="font-medium">

                                    {formatDate(
                                        latestConsultation.followUpDate
                                    )}

                                </p>

                            </div>

                        )}

                    </div>

                ) : (

                    <div className="border rounded-lg p-8 text-center text-gray-500">

                        No consultation recorded yet.

                    </div>

                )}

            </div>


            {/* =================================================
                APPOINTMENTS
            ================================================= */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-6 border-b">

                    <h2 className="text-xl font-semibold">

                        Appointment History

                    </h2>

                    <p className="text-gray-500 text-sm mt-1">

                        All appointments for this patient

                    </p>

                </div>


                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-slate-100">

                            <tr>

                                <th className="text-left p-4">
                                    Appointment
                                </th>

                                <th className="text-left p-4">
                                    Date
                                </th>

                                <th className="text-left p-4">
                                    Doctor
                                </th>

                                <th className="text-left p-4">
                                    Department
                                </th>

                                <th className="text-left p-4">
                                    Type
                                </th>

                                <th className="text-left p-4">
                                    Status
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {appointments.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={6}
                                        className="text-center p-10 text-gray-500"
                                    >
                                        No appointments found.
                                    </td>

                                </tr>

                            ) : (

                                appointments.map(
                                    (appointment) => (

                                        <tr
                                            key={appointment._id}
                                            className="border-t hover:bg-gray-50"
                                        >

                                            <td className="p-4">

                                                <div className="font-medium">

                                                    {appointment.appointmentNumber ||
                                                        `Token #${
                                                            appointment.tokenNumber ??
                                                            "-"
                                                        }`}

                                                </div>

                                                <div className="text-sm text-gray-500">

                                                    {appointment.appointmentTime ||
                                                        "-"}

                                                </div>

                                            </td>


                                            <td className="p-4">

                                                {formatDate(
                                                    appointment.appointmentDate
                                                )}

                                            </td>


                                            <td className="p-4">

                                                {appointment.doctor
                                                    ? `Dr. ${
                                                        appointment.doctor.firstName ||
                                                        ""
                                                    } ${
                                                        appointment.doctor.lastName ||
                                                        ""
                                                    }`
                                                    : "-"}

                                            </td>


                                            <td className="p-4">

                                                {appointment.department ||
                                                    appointment.doctor?.department ||
                                                    "-"}

                                            </td>


                                            <td className="p-4">

                                                {appointment.consultationType ||
                                                    "-"}

                                            </td>


                                            <td className="p-4">

                                                <StatusBadge
                                                    status={
                                                        appointment.status
                                                    }
                                                />

                                            </td>

                                        </tr>

                                    )
                                )

                            )}

                        </tbody>

                    </table>

                </div>

            </div>


            {/* =================================================
                CONSULTATION HISTORY
            ================================================= */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-6 border-b">

                    <h2 className="text-xl font-semibold">

                        Consultation History

                    </h2>

                </div>


                <div className="divide-y">

                    {consultations.length === 0 ? (

                        <div className="p-10 text-center text-gray-500">

                            No consultations found.

                        </div>

                    ) : (

                        consultations.map(
                            (consultation) => (

                                <div
                                    key={consultation._id}
                                    className="p-6 hover:bg-gray-50"
                                >

                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">

                                        <div>

                                            <div className="flex flex-wrap items-center gap-3">

                                                <h3 className="font-semibold">

                                                    {consultation.consultationNumber ||
                                                        `Consultation ${
                                                            consultation.consultationCount ||
                                                            ""
                                                        }`}

                                                </h3>

                                                <StatusBadge
                                                    status={
                                                        consultation.status ||
                                                        "DRAFT"
                                                    }
                                                />

                                            </div>

                                            <p className="text-sm text-gray-500 mt-1">

                                                {formatDate(
                                                    consultation.createdAt
                                                )}

                                            </p>

                                        </div>


                                        <Link
                                            to={`/doctor/consultations/${consultation._id}`}
                                            className="text-blue-600 hover:underline"
                                        >
                                            View Consultation
                                        </Link>

                                    </div>


                                    <div className="grid md:grid-cols-3 gap-4 mt-5">

                                        <ClinicalField
                                            label="Chief Complaint"
                                            value={
                                                consultation.chiefComplaint
                                            }
                                        />

                                        <ClinicalField
                                            label="Diagnosis"
                                            value={
                                                consultation.diagnosis
                                            }
                                        />

                                        <ClinicalField
                                            label="Doctor"
                                            value={
                                                consultation.doctor
                                                    ? `Dr. ${
                                                        consultation.doctor.firstName ||
                                                        ""
                                                    } ${
                                                        consultation.doctor.lastName ||
                                                        ""
                                                    }`
                                                    : "-"
                                            }
                                        />

                                    </div>

                                </div>

                            )
                        )

                    )}

                </div>

            </div>


            {/* =================================================
                PRESCRIPTIONS
            ================================================= */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="p-6 border-b">

                    <h2 className="text-xl font-semibold">

                        Prescription History

                    </h2>

                </div>


                <div className="divide-y">

                    {prescriptions.length === 0 ? (

                        <div className="p-10 text-center text-gray-500">

                            No prescriptions found.

                        </div>

                    ) : (

                        prescriptions.map(
                            (prescription) => (

                                <div
                                    key={prescription._id}
                                    className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
                                >

                                    <div>

                                        <p className="font-medium">

                                            Prescription

                                        </p>

                                        <p className="text-sm text-gray-500">

                                            {formatDate(
                                                prescription.createdAt
                                            )}

                                        </p>

                                        <p className="text-sm text-gray-500 mt-1">

                                            {
                                                prescription.medicines
                                                    ?.length ?? 0
                                            }{" "}

                                            Medicines

                                        </p>

                                        {prescription.doctor && (

                                            <p className="text-sm text-gray-500 mt-1">

                                                Dr.{" "}

                                                {prescription.doctor.firstName ||
                                                    ""}{" "}

                                                {prescription.doctor.lastName ||
                                                    ""}

                                            </p>

                                        )}

                                    </div>


                                    <a
                                        href={`http://localhost:5000/api/prescriptions/${prescription._id}/print`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-600 hover:underline"
                                    >
                                        Print Prescription
                                    </a>

                                </div>

                            )
                        )

                    )}

                </div>

            </div>


            {/* =================================================
                EMERGENCY CONTACT
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold mb-5">

                    Emergency Contact

                </h2>


                <div className="grid md:grid-cols-3 gap-6">

                    <InfoItem
                        label="Name"
                        value={
                            patient.emergencyContactName ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Mobile"
                        value={
                            patient.emergencyContactNumber ||
                            "-"
                        }
                    />

                    <InfoItem
                        label="Relation"
                        value={
                            patient.emergencyRelation ||
                            "-"
                        }
                    />

                </div>

            </div>

        </div>

    );

};


/* =========================================================
   INFO ITEM
========================================================= */

const InfoItem = ({
    label,
    value
}: {
    label: string;
    value: string | number;
}) => {

    return (

        <div>

            <p className="text-sm text-gray-500 mb-1">

                {label}

            </p>

            <p className="font-medium break-words">

                {value || "-"}

            </p>

        </div>

    );

};


/* =========================================================
   STAT CARD
========================================================= */

const StatCard = ({
    title,
    value,
    valueClass = "text-gray-900"
}: {
    title: string;
    value: string | number;
    valueClass?: string;
}) => {

    return (

        <div className="bg-white rounded-xl shadow p-5">

            <p className="text-gray-500 text-sm">

                {title}

            </p>

            <h2
                className={`text-2xl font-bold mt-2 ${valueClass}`}
            >

                {value}

            </h2>

        </div>

    );

};


/* =========================================================
   HISTORY BOX
========================================================= */

const HistoryBox = ({
    title,
    items = [],
    text = ""
}: {
    title: string;
    items?: string[];
    text?: string;
}) => {

    return (

        <div className="border rounded-lg p-4">

            <h3 className="font-semibold mb-3">

                {title}

            </h3>


            {items.length > 0 ? (

                <div className="flex flex-wrap gap-2">

                    {items.map(
                        (item, index) => (

                            <span
                                key={`${item}-${index}`}
                                className="bg-slate-100 px-3 py-1 rounded-full text-sm"
                            >

                                {item}

                            </span>

                        )
                    )}

                </div>

            ) : (

                <p className="text-gray-400 text-sm">

                    {text || "None recorded"}

                </p>

            )}

        </div>

    );

};


/* =========================================================
   VITAL
========================================================= */

const Vital = ({
    label,
    value
}: {
    label: string;
    value: string | number;
}) => {

    return (

        <div className="border rounded-lg p-4">

            <p className="text-xs text-gray-500">

                {label}

            </p>

            <p className="font-semibold mt-1">

                {value}

            </p>

        </div>

    );

};


/* =========================================================
   CLINICAL FIELD
========================================================= */

const ClinicalField = ({
    label,
    value
}: {
    label: string;
    value?: string;
}) => {

    return (

        <div>

            <p className="text-sm text-gray-500 mb-1">

                {label}

            </p>

            <p className="font-medium whitespace-pre-wrap">

                {value || "-"}

            </p>

        </div>

    );

};


/* =========================================================
   STATUS BADGE
========================================================= */

const StatusBadge = ({
    status
}: {
    status: string;
}) => {

    const styles: Record<string, string> = {

        BOOKED:
            "bg-blue-100 text-blue-700",

        CONFIRMED:
            "bg-blue-100 text-blue-700",

        CHECKED_IN:
            "bg-purple-100 text-purple-700",

        WAITING:
            "bg-yellow-100 text-yellow-700",

        IN_CONSULTATION:
            "bg-indigo-100 text-indigo-700",

        COMPLETED:
            "bg-green-100 text-green-700",

        POSTPONED:
            "bg-orange-100 text-orange-700",

        RESCHEDULED:
            "bg-orange-100 text-orange-700",

        CANCELLED:
            "bg-red-100 text-red-700",

        NO_SHOW:
            "bg-gray-100 text-gray-700",

        DRAFT:
            "bg-gray-100 text-gray-700"

    };


    return (

        <span
            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                styles[status] ||
                "bg-gray-100 text-gray-700"
            }`}
        >

            {status.replace(
                /_/g,
                " "
            )}

        </span>

    );

};


/* =========================================================
   DATE FORMAT
========================================================= */

const formatDate = (
    value?: string
) => {

    if (!value) return "-";

    const date =
        new Date(value);

    if (
        Number.isNaN(
            date.getTime()
        )
    ) {

        return "-";

    }

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

};


export default DocPatientProfile;