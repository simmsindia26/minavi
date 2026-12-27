import {
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import toast from "react-hot-toast";

import api from "../../api/axios";
import mindRubricsCatalogue from "../../constants/mindRubrics";
import remediesCatalogue from "../../constants/remedies";
import motherTincturesCatalogue from "../../constants/motherTinctures";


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
    dob?: string;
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
    _id?: string;
    appointmentNumber?: string;
    appointmentDate?: string;
    appointmentTime?: string;
    department?: string;
    consultationType?: string;
}

interface Vitals {
    height: string;
    weight: string;
    bmi: string;
    temperature: string;
    pulse: string;
    respiration: string;
    bloodPressure: string;
    spo2: string;
}

interface Consultation {
    _id: string;

    consultationNumber?: string;

    consultationCount?: number;

    patient?: Patient;

    doctor?: Doctor;

    appointment?: Appointment;

    vitals?: Partial<Vitals>;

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
}


/* =========================================================
   CATALOGUE-BACKED CONSULTATION TYPES
========================================================= */

interface MindRubricEntry {
    rubricNumber: number;
    title: string;
    patientsExpression: string;
    intensity: "" | "LOW" | "MODERATE" | "HIGH";
    clinicalNotes: string;
}




/* =========================================================
   COMPONENT
========================================================= */

const DoctorConsultation = () => {

    const navigate = useNavigate();

    /*
     * IMPORTANT
     *
     * URL:
     *
     * /doctor/consultations/:id
     *
     * Therefore "id" is the CONSULTATION ID.
     */

    const {
        id: consultationId
    } = useParams<{
        id: string;
    }>();


    /* =====================================================
       STATE
    ===================================================== */

    const [
        consultation,
        setConsultation
    ] = useState<Consultation | null>(
        null
    );


    const [
        loading,
        setLoading
    ] = useState(true);


    const [
        saving,
        setSaving
    ] = useState(false);


    const [
        completing,
        setCompleting
    ] = useState(false);


    /* =====================================================
       CLINICAL STATE
    ===================================================== */

    const [
        chiefComplaint,
        setChiefComplaint
    ] = useState("");


    const [
        presentIllness,
        setPresentIllness
    ] = useState("");


    const [
        pastHistory,
        setPastHistory
    ] = useState("");


    const [
        familyHistory,
        setFamilyHistory
    ] = useState("");


    const [
        examination,
        setExamination
    ] = useState("");


    const [
        diagnosis,
        setDiagnosis
    ] = useState("");


    const [
        advice,
        setAdvice
    ] = useState("");


    const [
        notes,
        setNotes
    ] = useState("");


    const [
        followUpDate,
        setFollowUpDate
    ] = useState("");


    /* =====================================================
       VITALS
    ===================================================== */

    const [
        vitals,
        setVitals
    ] = useState<Vitals>({

        height: "",

        weight: "",

        bmi: "",

        temperature: "",

        pulse: "",

        respiration: "",

        bloodPressure: "",

        spo2: ""

    });



    /* =====================================================
       DETAILED HOMEOPATHIC CONSULTATION SECTIONS
    ===================================================== */

    const [details, setDetails] = useState<Record<string, any>>(
        {
        "patientMindMethod": {
                "patientsOwnWords": "",
                "observations": "",
                "miasm": "",
                "concern": "",
                "ipr": ""
        },
        "psychologicalDimensions": {
                "reactionToDiseaseAndStress": "",
                "sensitivityAndVulnerability": "",
                "dominantDelusionsAlteredPerceptions": "",
                "coreDesiresAndFears": ""
        },
        "behavioralObservations": {
                "entryAndPosture": "",
                "speechAndCommunication": "",
                "attitudeTowardsDoctor": ""
        },
        "constitutionalGenerals": {
                "thermal": "",
                "thirst": "",
                "appetite": "",
                "dreams": "",
                "energy": "",
                "desire": "",
                "aversion": "",
                "sleep": "",
                "eyes": "",
                "ear": "",
                "nose": "",
                "tongue": ""
        },
        "relevantHistory": {
                "medicalSurgicalHistory": "",
                "allergies": "",
                "currentMedicinesAndTreatment": "",
                "reportNotes": ""
        },
        "remedyAnalysis": {
                "remedyDifferentialDiagnosis": {
                        "remedy1": "",
                        "remedy2": "",
                        "remedy3": "",
                        "remedy4": ""
                },
                "selectedRemedies": {
                        "dilution1": "",
                        "dilution2": "",
                        "motherTincture": "",
                        "others": "",
                        "potency": ""
                },
                "doses": {
                        "remedy1": "",
                        "remedy2": "",
                        "motherTincture": ""
                },
                "frequencyInstructions": {
                        "remedy1": "",
                        "remedy2": "",
                        "motherTincture": ""
                },
                "reasonForRemedySelection": "",
                "nextFollowUpDate": ""
        },
        "chiefComplaints": {
                "complaint": "",
                "duration": "",
                "onset": "",
                "diagnosisIfKnown": "",
                "suspectedCausativeFactor": ""
        }
}
    );

    // Mind rubrics are stored separately; remedies and mother tinctures are selected
    // directly inside the Remedy Analysis & Plan section from their catalogues.
    const [mindRubrics, setMindRubrics] = useState<MindRubricEntry[]>([]);
    const [mindRubricSearch, setMindRubricSearch] = useState("");

    const addMindRubric = (numberValue: string) => {
        const selected = mindRubricsCatalogue.find(item => String(item.number) === numberValue);
        if (!selected || mindRubrics.some(item => item.rubricNumber === selected.number)) return;
        setMindRubrics(previous => [...previous, {
            rubricNumber: selected.number,
            title: selected.title,
            patientsExpression: "",
            intensity: "",
            clinicalNotes: ""
        }]);
        setMindRubricSearch("");
    };

    const updateMindRubric = (index: number, field: keyof MindRubricEntry, value: string) => {
        setMindRubrics(previous => previous.map((item, i) => i === index ? { ...item, [field]: field === "rubricNumber" ? Number(value) as any : value } : item));
    };

    const updateDetail = (
        section: string,
        field: string,
        value: string
    ) => {
        setDetails((previous) => ({
            ...previous,
            [section]: {
                ...(previous[section] || {}),
                [field]: value
            }
        }));
    };


    const [
        labTests,
        setLabTests
    ] = useState<string[]>([]);


    const [
        labTestInput,
        setLabTestInput
    ] = useState("");


    /* =====================================================
       LOAD CONSULTATION
    ===================================================== */

    useEffect(() => {

        if (!consultationId) {

            toast.error(
                "Consultation ID is missing"
            );

            navigate(
                "/doctor/appointments"
            );

            return;

        }

        loadConsultation();

    }, [
        consultationId
    ]);


    /* =====================================================
       LOAD
    ===================================================== */

    const loadConsultation = async () => {

        if (!consultationId) {
            return;
        }

        try {

            setLoading(true);


            const response =
                await api.get(
                    `/doctor/consultations/${consultationId}`
                );


            const data =
                response.data?.data;


            if (!data) {

                throw new Error(
                    "Consultation not found"
                );

            }



            setConsultation(data);

            setMindRubrics(Array.isArray(data.mindRubrics) ? data.mindRubrics : []);

            // Load all additional consultation sections without discarding defaults.
            setDetails((previous) => {
                const mergeSection = (key: string) => ({
                    ...(previous[key] || {}),
                    ...(data[key] || {})
                });

                const remedyDefaults = previous.remedyAnalysis || {};
                const remedyData = data.remedyAnalysis || {};

                return {
                    ...previous,
                    chiefComplaints: mergeSection("chiefComplaints"),
                    patientMindMethod: mergeSection("patientMindMethod"),
                    psychologicalDimensions: mergeSection("psychologicalDimensions"),
                    behavioralObservations: mergeSection("behavioralObservations"),
                    constitutionalGenerals: mergeSection("constitutionalGenerals"),
                    relevantHistory: mergeSection("relevantHistory"),
                    remedyAnalysis: {
                        ...remedyDefaults,
                        ...remedyData,
                        remedyDifferentialDiagnosis: {
                            ...(remedyDefaults.remedyDifferentialDiagnosis || {}),
                            ...(remedyData.remedyDifferentialDiagnosis || {})
                        },
                        selectedRemedies: {
                            ...(remedyDefaults.selectedRemedies || {}),
                            ...(remedyData.selectedRemedies || {})
                        },
                        doses: {
                            ...(remedyDefaults.doses || {}),
                            ...(remedyData.doses || {})
                        },
                        frequencyInstructions: {
                            ...(remedyDefaults.frequencyInstructions || {}),
                            ...(remedyData.frequencyInstructions || {})
                        },
                        nextFollowUpDate: remedyData.nextFollowUpDate
                            ? String(remedyData.nextFollowUpDate).substring(0, 10)
                            : ""
                    }
                };
            });



            /* ==========================
               Clinical Data
            ========================== */

            setChiefComplaint(
                data.chiefComplaint || ""
            );

            setPresentIllness(
                data.presentIllness || ""
            );

            setPastHistory(
                data.pastHistory || ""
            );

            setFamilyHistory(
                data.familyHistory || ""
            );

            setExamination(
                data.examination || ""
            );

            setDiagnosis(
                data.diagnosis || ""
            );

            setAdvice(
                data.advice || ""
            );

            setNotes(
                data.notes || ""
            );


            if (data.followUpDate) {

                setFollowUpDate(
                    String(
                        data.followUpDate
                    ).substring(0, 10)
                );

            }


            /* ==========================
               Vitals
            ========================== */

            setVitals({

                height:
                    data.vitals?.height != null
                        ? String(
                            data.vitals.height
                        )
                        : "",

                weight:
                    data.vitals?.weight != null
                        ? String(
                            data.vitals.weight
                        )
                        : "",

                bmi:
                    data.vitals?.bmi != null
                        ? String(
                            data.vitals.bmi
                        )
                        : "",

                temperature:
                    data.vitals?.temperature != null
                        ? String(
                            data.vitals.temperature
                        )
                        : "",

                pulse:
                    data.vitals?.pulse != null
                        ? String(
                            data.vitals.pulse
                        )
                        : "",

                respiration:
                    data.vitals?.respiration != null
                        ? String(
                            data.vitals.respiration
                        )
                        : "",

                bloodPressure:
                    data.vitals?.bloodPressure ||
                    "",

                spo2:
                    data.vitals?.spo2 != null
                        ? String(
                            data.vitals.spo2
                        )
                        : ""

            });


        } catch (error: any) {

            console.error(
                "Consultation load error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "Unable to load consultation"
            );

        } finally {

            setLoading(false);

        }

    };


    /* =====================================================
       UPDATE VITAL
    ===================================================== */

    const updateVital = (
        field: keyof Vitals,
        value: string
    ) => {

        setVitals(
            previous => ({

                ...previous,

                [field]: value

            })
        );

    };


    /* =====================================================
       CALCULATE BMI
    ===================================================== */

    useEffect(() => {

        const weight =
            Number(
                vitals.weight
            );

        const heightCm =
            Number(
                vitals.height
            );


        if (
            weight > 0 &&
            heightCm > 0
        ) {

            const heightM =
                heightCm / 100;


            const bmi =
                weight /
                (
                    heightM *
                    heightM
                );


            setVitals(
                previous => ({

                    ...previous,

                    bmi:
                        bmi.toFixed(1)

                })
            );

        }

    }, [
        vitals.weight,
        vitals.height
    ]);


    /* =====================================================
       UPDATE CONSULTATION
    ===================================================== */

    const saveConsultation = async () => {

        if (!consultationId) {

            toast.error(
                "Consultation ID is missing"
            );

            return;

        }


        const remedyAnalysis = details.remedyAnalysis || {};
        const differential = remedyAnalysis.remedyDifferentialDiagnosis || {};
        const selected = remedyAnalysis.selectedRemedies || {};

        const remedyNames = new Set<string>(remediesCatalogue.map(item => item.name));
        const motherTinctureNames = new Set<string>(motherTincturesCatalogue.map(item => item.name));

        const invalidRemedy = [
            differential.remedy1,
            differential.remedy2,
            differential.remedy3,
            differential.remedy4,
            selected.dilution1,
            selected.dilution2
        ].find(value => value && !remedyNames.has(String(value)));

        if (invalidRemedy) {
            toast.error("Please select all remedies from the Remedies catalogue.");
            return;
        }

        if (selected.motherTincture && !motherTinctureNames.has(String(selected.motherTincture))) {
            toast.error("Please select the mother tincture from the Mother Tinctures catalogue.");
            return;
        }

        try {

            setSaving(true);


            const response =
                await api.put(
                    `/doctor/consultations/${consultationId}`,
                    {

                        vitals: {

                            height:
                                vitals.height
                                    ? Number(
                                        vitals.height
                                    )
                                    : undefined,

                            weight:
                                vitals.weight
                                    ? Number(
                                        vitals.weight
                                    )
                                    : undefined,

                            bmi:
                                vitals.bmi
                                    ? Number(
                                        vitals.bmi
                                    )
                                    : undefined,

                            temperature:
                                vitals.temperature
                                    ? Number(
                                        vitals.temperature
                                    )
                                    : undefined,

                            pulse:
                                vitals.pulse
                                    ? Number(
                                        vitals.pulse
                                    )
                                    : undefined,

                            respiration:
                                vitals.respiration
                                    ? Number(
                                        vitals.respiration
                                    )
                                    : undefined,

                            bloodPressure:
                                vitals.bloodPressure,

                            spo2:
                                vitals.spo2
                                    ? Number(
                                        vitals.spo2
                                    )
                                    : undefined

                        },

                        chiefComplaint,

                        presentIllness,

                        pastHistory,

                        familyHistory,

                        examination,

                        diagnosis,

                        advice,

                        notes,

                        followUpDate:
                            followUpDate ||
                            undefined,

                        ...details,
                        mindRubrics,
                        remedies: [
                            details.remedyAnalysis?.selectedRemedies?.dilution1,
                            details.remedyAnalysis?.selectedRemedies?.dilution2
                        ].filter(Boolean).map(name => ({
                            name,
                            potency: details.remedyAnalysis?.selectedRemedies?.potency || "",
                            dose: details.remedyAnalysis?.doses?.remedy1 || "",
                            frequency: details.remedyAnalysis?.frequencyInstructions?.remedy1 || "",
                            duration: "",
                            reasonForSelection: details.remedyAnalysis?.reasonForRemedySelection || "",
                            instructions: ""
                        })),
                        motherTinctures: details.remedyAnalysis?.selectedRemedies?.motherTincture ? [{
                            name: details.remedyAnalysis.selectedRemedies.motherTincture,
                            dose: details.remedyAnalysis?.doses?.motherTincture || "",
                            frequency: details.remedyAnalysis?.frequencyInstructions?.motherTincture || "",
                            duration: "",
                            reasonForSelection: details.remedyAnalysis?.reasonForRemedySelection || "",
                            instructions: ""
                        }] : [],
                        remedyAnalysis: {
                            ...details.remedyAnalysis,
                            nextFollowUpDate:
                                details.remedyAnalysis?.nextFollowUpDate || null
                        }

                    }
                );


            setConsultation(
                response.data?.data ||
                consultation
            );


            toast.success(
                "Consultation saved"
            );

        } catch (error: any) {

            console.error(
                "Save consultation error:",
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to save consultation"
            );

        } finally {

            setSaving(false);

        }

    };


    /* =====================================================
       LAB TEST
    ===================================================== */

    const addLabTest = () => {

        const value =
            labTestInput.trim();


        if (!value) {
            return;
        }


        setLabTests(
            previous => [
                ...previous,
                value
            ]
        );


        setLabTestInput("");

    };


    const removeLabTest = (
        index: number
    ) => {

        setLabTests(
            previous =>
                previous.filter(
                    (_, testIndex) =>
                        testIndex !== index
                )
        );

    };


    /* =====================================================
       COMPLETE CONSULTATION
    ===================================================== */

    const completeConsultation =
        async () => {

            if (!consultationId) {

                toast.error(
                    "Consultation ID is missing"
                );

                return;

            }


            try {

                /*
                 * Save latest clinical information
                 * before completing.
                 */

                await saveConsultation();


                setCompleting(true);


                const response =
                    await api.patch(
                        `/doctor/consultations/${consultationId}/complete`
                    );


                setConsultation(
                    response.data?.data ||
                    consultation
                );


                toast.success(
                    "Consultation completed"
                );


                navigate(
                    "/doctor/appointments"
                );


            } catch (error: any) {

                console.error(
                    "Complete consultation error:",
                    error
                );


                toast.error(
                    error.response?.data?.message ||
                    "Unable to complete consultation"
                );

            } finally {

                setCompleting(false);

            }

        };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="p-6">

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <div className="animate-pulse">

                        <div className="h-7 bg-gray-200 rounded w-64 mx-auto mb-4" />

                        <div className="h-4 bg-gray-200 rounded w-80 mx-auto" />

                    </div>

                    <p className="text-gray-500 mt-5">
                        Loading consultation...
                    </p>

                </div>

            </div>

        );

    }


    /* =====================================================
       NOT FOUND
    ===================================================== */

    if (!consultation) {

        return (

            <div className="p-6">

                <div className="bg-white rounded-xl shadow p-10 text-center">

                    <h2 className="text-xl font-bold text-gray-800">
                        Consultation not found
                    </h2>

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/doctor/appointments"
                            )
                        }
                        className="mt-5 bg-blue-600 text-white px-5 py-2.5 rounded-lg"
                    >
                        Back to Appointments
                    </button>

                </div>

            </div>

        );

    }


    const patient =
        consultation.patient;


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-6 pb-10">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                <div>

                    <button
                        type="button"
                        onClick={() =>
                            navigate(
                                "/doctor/appointments"
                            )
                        }
                        className="text-sm text-blue-600 hover:text-blue-800 mb-2"
                    >
                        ← Back to Appointments
                    </button>

                    <h1 className="text-3xl font-bold text-gray-900">
                        Patient Consultation
                    </h1>

                    <p className="text-gray-500 mt-1">

                        Consultation No:{" "}

                        <span className="font-medium">
                            {
                                consultation.consultationNumber ||
                                "-"
                            }
                        </span>

                    </p>

                </div>


                <div className="flex gap-3">

                    <button
                        type="button"
                        onClick={saveConsultation}
                        disabled={saving}
                        className="border border-gray-300 bg-white hover:bg-gray-50 px-5 py-2.5 rounded-lg font-medium disabled:opacity-50"
                    >

                        {saving
                            ? "Saving..."
                            : "Save Consultation"
                        }

                    </button>


                    <button
                        type="button"
                        onClick={completeConsultation}
                        disabled={
                            completing ||
                            consultation.status ===
                                "COMPLETED"
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-medium disabled:opacity-50"
                    >

                        {completing
                            ? "Completing..."
                            : "Complete Consultation"
                        }

                    </button>

                </div>

            </div>


            {/* =================================================
                PATIENT INFORMATION
            ================================================= */}

            <section className="bg-white rounded-xl shadow">

                <div className="px-6 py-4 border-b">

                    <h2 className="text-lg font-bold text-gray-900">
                        Patient Information
                    </h2>

                </div>


                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">

                    <Info
                        label="Patient"
                        value={
                            patient
                                ? `${patient.firstName || ""} ${patient.lastName || ""}`.trim()
                                : "-"
                        }
                    />

                    <Info
                        label="Patient ID"
                        value={
                            patient?.patientId
                        }
                    />

                    <Info
                        label="Age"
                        value={
                            patient?.age
                                ? `${patient.age} yrs`
                                : "-"
                        }
                    />

                    <Info
                        label="Gender"
                        value={
                            patient?.gender
                        }
                    />

                    <Info
                        label="Mobile"
                        value={
                            patient?.mobile
                        }
                    />

                    <Info
                        label="Blood Group"
                        value={
                            patient?.bloodGroup
                        }
                    />

                    <Info
                        label="Appointment"
                        value={
                            consultation
                                .appointment
                                ?.appointmentTime
                        }
                    />

                    <Info
                        label="Department"
                        value={
                            consultation
                                .appointment
                                ?.department
                        }
                    />

                </div>

            </section>


            {/* =================================================
                VITALS
            ================================================= */}

            <section className="bg-white rounded-xl shadow">

                <SectionHeader
                    title="Vitals"
                />


                <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-5">

                    <Input
                        label="Height (cm)"
                        value={
                            vitals.height
                        }
                        onChange={value =>
                            updateVital(
                                "height",
                                value
                            )
                        }
                        type="number"
                    />

                    <Input
                        label="Weight (kg)"
                        value={
                            vitals.weight
                        }
                        onChange={value =>
                            updateVital(
                                "weight",
                                value
                            )
                        }
                        type="number"
                    />

                    <Input
                        label="BMI"
                        value={
                            vitals.bmi
                        }
                        onChange={value =>
                            updateVital(
                                "bmi",
                                value
                            )
                        }
                        type="number"
                    />

                    <Input
                        label="Temperature"
                        value={
                            vitals.temperature
                        }
                        onChange={value =>
                            updateVital(
                                "temperature",
                                value
                            )
                        }
                        type="number"
                    />

                    <Input
                        label="Pulse"
                        value={
                            vitals.pulse
                        }
                        onChange={value =>
                            updateVital(
                                "pulse",
                                value
                            )
                        }
                        type="number"
                    />

                    <Input
                        label="Respiration"
                        value={
                            vitals.respiration
                        }
                        onChange={value =>
                            updateVital(
                                "respiration",
                                value
                            )
                        }
                        type="number"
                    />

                    <Input
                        label="Blood Pressure"
                        value={
                            vitals.bloodPressure
                        }
                        onChange={value =>
                            updateVital(
                                "bloodPressure",
                                value
                            )
                        }
                        placeholder="120/80"
                    />

                    <Input
                        label="SpO2 (%)"
                        value={
                            vitals.spo2
                        }
                        onChange={value =>
                            updateVital(
                                "spo2",
                                value
                            )
                        }
                        type="number"
                    />

                </div>

            </section>


            {/* =================================================
                CLINICAL INFORMATION
            ================================================= */}

            <section className="bg-white rounded-xl shadow">

                <SectionHeader
                    title="Clinical Information"
                />


                <div className="p-6 space-y-5">

                    <Textarea
                        label="Chief Complaint"
                        value={
                            chiefComplaint
                        }
                        onChange={
                            setChiefComplaint
                        }
                        placeholder="Enter patient's main complaint..."
                    />


                    <Textarea
                        label="Present Illness"
                        value={
                            presentIllness
                        }
                        onChange={
                            setPresentIllness
                        }
                        placeholder="History of present illness..."
                    />


                    <div className="grid md:grid-cols-2 gap-5">

                        <Textarea
                            label="Past History"
                            value={
                                pastHistory
                            }
                            onChange={
                                setPastHistory
                            }
                            placeholder="Previous illnesses, surgeries, etc."
                        />


                        <Textarea
                            label="Family History"
                            value={
                                familyHistory
                            }
                            onChange={
                                setFamilyHistory
                            }
                            placeholder="Relevant family history..."
                        />

                    </div>


                    <Textarea
                        label="Clinical Examination"
                        value={
                            examination
                        }
                        onChange={
                            setExamination
                        }
                        placeholder="Doctor's examination and observations..."
                    />


                    <Textarea
                        label="Diagnosis"
                        value={
                            diagnosis
                        }
                        onChange={
                            setDiagnosis
                        }
                        placeholder="Enter diagnosis..."
                    />

                </div>

            </section>



            {/* =================================================
                1. CHIEF COMPLAINTS
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="1. Chief Complaints" />
                <div className="p-6 grid md:grid-cols-2 gap-5">
                    <DetailField label="Complaint" value={details.chiefComplaints?.complaint || ""} onChange={(v) => updateDetail("chiefComplaints", "complaint", v)} multiline />
                    <Input label="Duration" value={details.chiefComplaints?.duration || ""} onChange={(v) => updateDetail("chiefComplaints", "duration", v)} placeholder="e.g. 3 days" />
                    <Input label="Onset" value={details.chiefComplaints?.onset || ""} onChange={(v) => updateDetail("chiefComplaints", "onset", v)} placeholder="Gradual / sudden" />
                    <Input label="Diagnosis, if known" value={details.chiefComplaints?.diagnosisIfKnown || ""} onChange={(v) => updateDetail("chiefComplaints", "diagnosisIfKnown", v)} />
                    <div className="md:col-span-2">
                        <DetailField label="Suspected causative factor" value={details.chiefComplaints?.suspectedCausativeFactor || ""} onChange={(v) => updateDetail("chiefComplaints", "suspectedCausativeFactor", v)} multiline />
                    </div>
                </div>
            </section>

            {/* =================================================
                2. PATIENT'S WORDS & MIND METHOD
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="2. Patient’s Words & Mind Method" />
                <div className="p-6 grid md:grid-cols-2 gap-5">
                    <DetailField label="Patient's own words" value={details.patientMindMethod?.patientsOwnWords || ""} onChange={(v) => updateDetail("patientMindMethod", "patientsOwnWords", v)} multiline />
                    <DetailField label="Your observations" value={details.patientMindMethod?.observations || ""} onChange={(v) => updateDetail("patientMindMethod", "observations", v)} multiline />
                    <Input label="Miasm" value={details.patientMindMethod?.miasm || ""} onChange={(v) => updateDetail("patientMindMethod", "miasm", v)} />
                    <Input label="Concern" value={details.patientMindMethod?.concern || ""} onChange={(v) => updateDetail("patientMindMethod", "concern", v)} />
                    <Input label="IPR" value={details.patientMindMethod?.ipr || ""} onChange={(v) => updateDetail("patientMindMethod", "ipr", v)} />
                </div>
            </section>

            {/* =================================================
                3. CORE PSYCHOLOGICAL DIMENSIONS
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="3. Core Psychological Dimensions" />
                <div className="p-6 space-y-5">
                    <DetailField label="Reaction to Disease & Stress" value={details.psychologicalDimensions?.reactionToDiseaseAndStress || ""} onChange={(v) => updateDetail("psychologicalDimensions", "reactionToDiseaseAndStress", v)} multiline />
                    <DetailField label="Sensitivity & Vulnerability" value={details.psychologicalDimensions?.sensitivityAndVulnerability || ""} onChange={(v) => updateDetail("psychologicalDimensions", "sensitivityAndVulnerability", v)} multiline />
                    <DetailField label="Dominant Delusions / Altered Perceptions" value={details.psychologicalDimensions?.dominantDelusionsAlteredPerceptions || ""} onChange={(v) => updateDetail("psychologicalDimensions", "dominantDelusionsAlteredPerceptions", v)} multiline />
                    <DetailField label="Core Desires & Fears" value={details.psychologicalDimensions?.coreDesiresAndFears || ""} onChange={(v) => updateDetail("psychologicalDimensions", "coreDesiresAndFears", v)} multiline />
                </div>
            </section>

            {/* =================================================
                4. PHYSICIAN'S BEHAVIORAL OBSERVATIONS
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="4. Physician’s Behavioral Observations" />
                <div className="p-6 space-y-5">
                    <DetailField label="Entry & Posture" hint="Sitting posture, gait, restlessness, facial expressions, smiling while suffering." value={details.behavioralObservations?.entryAndPosture || ""} onChange={(v) => updateDetail("behavioralObservations", "entryAndPosture", v)} multiline />
                    <DetailField label="Speech & Communication" hint="Tone, speed, hiding facts, exaggerating, interrupting, weeping or laughing." value={details.behavioralObservations?.speechAndCommunication || ""} onChange={(v) => updateDetail("behavioralObservations", "speechAndCommunication", v)} multiline />
                    <DetailField label="Attitude Towards Doctor" hint="Demanding, submissive, suspicious, formal, over-friendly, frivolous." value={details.behavioralObservations?.attitudeTowardsDoctor || ""} onChange={(v) => updateDetail("behavioralObservations", "attitudeTowardsDoctor", v)} multiline />
                </div>
            </section>

            {/* =================================================
                5/6. CONSTITUTIONAL GENERALS
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="6. Constitutional Generals" />
                <div className="p-6 grid md:grid-cols-2 gap-5">
                    {[
                        ["thermal", "Thermal", true],
                        ["thirst", "Thirst", true],
                        ["appetite", "Appetite", true],
                        ["dreams", "Dreams", false],
                        ["energy", "Energy", true],
                        ["desire", "Desire", false],
                        ["aversion", "Aversion", false],
                        ["sleep", "Sleep", false],
                        ["eyes", "Eyes", false],
                        ["ear", "Ear", false],
                        ["nose", "Nose", false],
                        ["tongue", "Tongue", false]
                    ].map(([field, label, dropdown]) => (
                        <div key={String(field)}>
                            {dropdown ? (
                                <Select
                                    label={String(label)}
                                    value={details.constitutionalGenerals?.[String(field)] || ""}
                                    onChange={(v) => updateDetail("constitutionalGenerals", String(field), v)}
                                    options={["Not recorded", "Normal", "Increased", "Decreased", "Worse", "Better", "Warm", "Cold"]}
                                />
                            ) : (
                                <Input
                                    label={String(label)}
                                    value={details.constitutionalGenerals?.[String(field)] || ""}
                                    onChange={(v) => updateDetail("constitutionalGenerals", String(field), v)}
                                    placeholder="Not recorded"
                                />
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* =================================================
                7. RELEVANT HISTORY
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="7. Relevant History" />
                <div className="p-6 space-y-5">
                    <DetailField label="Medical / surgical history" value={details.relevantHistory?.medicalSurgicalHistory || ""} onChange={(v) => updateDetail("relevantHistory", "medicalSurgicalHistory", v)} multiline />
                    <DetailField label="Allergies" value={details.relevantHistory?.allergies || ""} onChange={(v) => updateDetail("relevantHistory", "allergies", v)} multiline />
                    <DetailField label="Current medicines & other treatment" value={details.relevantHistory?.currentMedicinesAndTreatment || ""} onChange={(v) => updateDetail("relevantHistory", "currentMedicinesAndTreatment", v)} multiline />
                    <DetailField label="Report notes" value={details.relevantHistory?.reportNotes || ""} onChange={(v) => updateDetail("relevantHistory", "reportNotes", v)} multiline />
                </div>
            </section>

            {/* =================================================
                8. REMEDY ANALYSIS & PLAN
                Only catalogue Remedies and Mother Tinctures are selectable.
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="8. Remedy Analysis & Plan" />
                <div className="p-6 space-y-6">
                    {(() => {
                        const remedyAnalysis = details.remedyAnalysis || {};
                        const differential = remedyAnalysis.remedyDifferentialDiagnosis || {};
                        const selected = remedyAnalysis.selectedRemedies || {};
                        const doses = remedyAnalysis.doses || {};
                        const frequencies = remedyAnalysis.frequencyInstructions || {};
                        const updateSection = (section: string, field: string, value: string) => setDetails(previous => ({
                            ...previous,
                            remedyAnalysis: { ...previous.remedyAnalysis, [section]: { ...previous.remedyAnalysis?.[section], [field]: value } }
                        }));
                        const updateTop = (field: string, value: string) => setDetails(previous => ({
                            ...previous, remedyAnalysis: { ...previous.remedyAnalysis, [field]: value }
                        }));
                        const catalogueSelect = (label: string, value: string, options: readonly { number: number; name: string }[], onChange: (value: string) => void, placeholder: string) => (
                            <div className="space-y-1 min-w-0">
                                <label className="block text-xs font-medium text-gray-600">{label}</label>
                                <select value={value || ""} onChange={event => onChange(event.target.value)} className="w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    <option value="">{placeholder}</option>
                                    {options.map(item => <option key={item.number} value={item.name}>{item.name}</option>)}
                                </select>
                            </div>
                        );
                        const simpleSelect = (label: string, value: string, options: string[], onChange: (value: string) => void) => (
                            <div className="space-y-1 min-w-0">
                                <label className="block text-xs font-medium text-gray-600">{label}</label>
                                <select value={value || ""} onChange={event => onChange(event.target.value)} className="w-full min-w-0 border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    {options.map(option => <option key={option} value={option === "Not recorded" ? "" : option}>{option}</option>)}
                                </select>
                            </div>
                        );
                        const doseOptions = ["Not recorded", "1 drop", "2 drops", "5 drops", "10 drops", "1 pill", "2 pills", "3 pills", "4 pills", "1 tablet", "2 tablets", "As directed"];
                        const frequencyOptions = ["Not recorded", "Once daily", "Twice daily", "Thrice daily", "Every 2 hours", "Every 4 hours", "Every 6 hours", "Every 8 hours", "Weekly", "As directed"];
                        return <>
                            <div className="space-y-3">
                                <h3 className="font-semibold text-gray-800">Remedy Differential Diagnosis</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {(["remedy1", "remedy2", "remedy3", "remedy4"] as const).map((field, index) => catalogueSelect(`Remedy ${index + 1}`, differential[field] || "", remediesCatalogue, value => updateSection("remedyDifferentialDiagnosis", field, value), "Choose a remedy"))}
                                </div>
                            </div>
                            <div className="border-t pt-5 space-y-3">
                                <h3 className="font-semibold text-gray-800">Selected Remedies</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {catalogueSelect("Dilution 1", selected.dilution1 || "", remediesCatalogue, value => updateSection("selectedRemedies", "dilution1", value), "Choose remedy")}
                                    {catalogueSelect("Dilution 2", selected.dilution2 || "", remediesCatalogue, value => updateSection("selectedRemedies", "dilution2", value), "Choose remedy")}
                                    {catalogueSelect("Mother Tincture", selected.motherTincture || "", motherTincturesCatalogue, value => updateSection("selectedRemedies", "motherTincture", value), "Choose mother tincture")}
                                    <div className="space-y-1"><label className="block text-xs font-medium text-gray-600">Others</label><input value={selected.others || ""} onChange={event => updateSection("selectedRemedies", "others", event.target.value)} placeholder="Not recorded" className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm" /></div>
                                </div>
                                <div className="space-y-1"><label className="block text-xs font-medium text-gray-600">Potency</label><select value={selected.potency || ""} onChange={event => updateSection("selectedRemedies", "potency", event.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 bg-white text-sm"><option value="">Not recorded</option>{["Q", "1X", "2X", "3X", "6X", "12X", "30C", "200C", "1M", "10M", "50M", "CM"].map(value => <option key={value} value={value}>{value}</option>)}</select></div>
                            </div>
                            <div className="border-t pt-5 space-y-3"><h3 className="font-semibold text-gray-800">Doses</h3><div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {simpleSelect("Remedy 1", doses.remedy1 || "", doseOptions, value => updateSection("doses", "remedy1", value))}
                                {simpleSelect("Remedy 2", doses.remedy2 || "", doseOptions, value => updateSection("doses", "remedy2", value))}
                                {simpleSelect("Mother Tincture", doses.motherTincture || "", doseOptions, value => updateSection("doses", "motherTincture", value))}
                            </div></div>
                            <div className="border-t pt-5 space-y-3"><h3 className="font-semibold text-gray-800">Frequency / Instructions</h3><div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {simpleSelect("Remedy 1", frequencies.remedy1 || "", frequencyOptions, value => updateSection("frequencyInstructions", "remedy1", value))}
                                {simpleSelect("Remedy 2", frequencies.remedy2 || "", frequencyOptions, value => updateSection("frequencyInstructions", "remedy2", value))}
                                {simpleSelect("Mother Tincture", frequencies.motherTincture || "", frequencyOptions, value => updateSection("frequencyInstructions", "motherTincture", value))}
                            </div></div>
                            <div className="space-y-4 border-t pt-5">
                                <DetailField label="Why did I select this remedy?" value={remedyAnalysis.reasonForRemedySelection || ""} onChange={value => updateTop("reasonForRemedySelection", value)} multiline />
                                <Input label="Next follow-up date" type="date" value={remedyAnalysis.nextFollowUpDate || ""} onChange={value => updateTop("nextFollowUpDate", value)} />
                            </div>
                        </>;
                    })()}
                </div>
            </section>

            {/* =================================================
                MIND RUBRICS - LOCAL CATALOGUE
            ================================================= */}
            <section className="bg-white rounded-xl shadow">
                <SectionHeader title="Mind Rubrics Catalogue" />
                <div className="p-6 space-y-5">
                    <p className="text-sm text-gray-500">Search the supplied mind-rubric catalogue (550 entries) and add relevant rubrics to this consultation.</p>
                    <div className="grid md:grid-cols-[1fr_auto] gap-3">
                        <input
                            value={mindRubricSearch}
                            onChange={e => setMindRubricSearch(e.target.value)}
                            placeholder="Search rubric title, e.g. anxiety..."
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5"
                        />
                        <select
                            value=""
                            onChange={e => addMindRubric(e.target.value)}
                            className="border border-blue-600 text-blue-700 rounded-lg px-4 py-2.5 bg-white"
                        >
                            <option value="">Add matching rubric</option>
                            {mindRubricsCatalogue
                                .filter(item => !mindRubrics.some(r => r.rubricNumber === item.number))
                                .filter(item => !mindRubricSearch || item.title.toLowerCase().includes(mindRubricSearch.toLowerCase()) || item["PLAIN-LANGUAGE MEANING"].toLowerCase().includes(mindRubricSearch.toLowerCase()))
                                .slice(0, 80)
                                .map(item => <option key={item.number} value={String(item.number)}>{item.title}</option>)}
                        </select>
                    </div>
                    {mindRubrics.map((item, index) => {
                        const catalogueItem = mindRubricsCatalogue.find(r => r.number === item.rubricNumber);
                        if (!catalogueItem) return null;
                        return (
                            <div key={`${item.rubricNumber}-${index}`} className="border rounded-xl p-4 space-y-4">
                                <div className="flex flex-wrap justify-between items-center gap-2">
                                    <div>
                                        <h3 className="font-semibold text-gray-900">{catalogueItem.title}</h3>
                                        <p className="text-xs text-gray-500">Catalogue #{catalogueItem.number} · PDF page {catalogueItem.pdf_page ?? "—"}</p>
                                    </div>
                                    <button type="button" onClick={() => setMindRubrics(p => p.filter((_, i) => i !== index))} className="text-sm text-red-600">Remove</button>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="bg-amber-50 rounded-lg p-3">
                                        <p className="text-xs font-semibold text-amber-900 mb-1">PLAIN-LANGUAGE MEANING</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["PLAIN-LANGUAGE MEANING"]}</p>
                                    </div>
                                    <div className="bg-slate-50 rounded-lg p-3">
                                        <p className="text-xs font-semibold text-slate-700 mb-1">आसान हिंदी में</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["आसान हिंदी में"] || "Not available"}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <p className="text-xs font-semibold text-gray-600 mb-1">PATIENT’S PROBABLE EXPRESSIONS</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["PATIENT’S PROBABLE EXPRESSIONS"]}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <p className="text-xs font-semibold text-gray-600 mb-1">CLINICAL INTERPRETATION</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["CLINICAL INTERPRETATION"]}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-gray-600 mb-1">CLOSELY RELATED RUBRICS</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["CLOSELY RELATED RUBRICS"]}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-gray-600 mb-1">LEADING REMEDIES TO DIFFERENTIATE</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["LEADING REMEDIES TO DIFFERENTIATE"]}</p>
                                    </div>
                                    <div className="md:col-span-2">
                                        <p className="text-xs font-semibold text-red-700 mb-1">COMMON MISTAKE</p>
                                        <p className="text-sm whitespace-pre-line">{catalogueItem["COMMON MISTAKE"]}</p>
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-4 border-t pt-4">
                                    <DetailField label="Patient's actual expression" value={item.patientsExpression} onChange={v => updateMindRubric(index, "patientsExpression", v)} multiline />
                                    <Select label="Clinical intensity" value={item.intensity || "Not recorded"} onChange={v => updateMindRubric(index, "intensity", v === "Not recorded" ? "" : v)} options={["Not recorded", "LOW", "MODERATE", "HIGH"]} />
                                    <div className="md:col-span-2">
                                        <DetailField label="Doctor's clinical notes" value={item.clinicalNotes} onChange={v => updateMindRubric(index, "clinicalNotes", v)} multiline />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {mindRubrics.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No mind rubrics selected yet.</p>}
                </div>
            </section>

            {/* =================================================
                LAB TESTS
            ================================================= */}

            <section className="bg-white rounded-xl shadow">

                <SectionHeader
                    title="Laboratory Tests"
                />


                <div className="p-6">

                    <div className="flex gap-3">

                        <input
                            type="text"
                            value={
                                labTestInput
                            }
                            onChange={e =>
                                setLabTestInput(
                                    e.target.value
                                )
                            }
                            onKeyDown={e => {

                                if (
                                    e.key ===
                                    "Enter"
                                ) {

                                    e.preventDefault();

                                    addLabTest();

                                }

                            }}
                            placeholder="Enter laboratory test"
                            className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />


                        <button
                            type="button"
                            onClick={
                                addLabTest
                            }
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg"
                        >
                            Add
                        </button>

                    </div>


                    {labTests.length >
                        0 && (

                        <div className="flex flex-wrap gap-2 mt-4">

                            {labTests.map(
                                (
                                    test,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg flex items-center gap-2"
                                    >

                                        <span>
                                            {test}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeLabTest(
                                                    index
                                                )
                                            }
                                            className="font-bold"
                                        >
                                            ×
                                        </button>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </div>

            </section>


            {/* =================================================
                ADVICE / FOLLOW UP
            ================================================= */}

            <section className="bg-white rounded-xl shadow">

                <SectionHeader
                    title="Advice & Follow-up"
                />


                <div className="p-6 space-y-5">

                    <Textarea
                        label="Advice"
                        value={
                            advice
                        }
                        onChange={
                            setAdvice
                        }
                        placeholder="Advice for the patient..."
                    />


                    <div className="grid md:grid-cols-2 gap-5">

                        <Input
                            label="Follow-up Date"
                            type="date"
                            value={
                                followUpDate
                            }
                            onChange={
                                setFollowUpDate
                            }
                        />

                    </div>


                    <Textarea
                        label="Additional Notes"
                        value={
                            notes
                        }
                        onChange={
                            setNotes
                        }
                        placeholder="Additional consultation notes..."
                    />

                </div>

            </section>


            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="flex flex-col md:flex-row gap-3 justify-end">

                    <button
                        type="button"
                        onClick={
                            saveConsultation
                        }
                        disabled={
                            saving
                        }
                        className="border border-gray-300 hover:bg-gray-50 px-6 py-3 rounded-lg font-medium disabled:opacity-50"
                    >

                        {saving
                            ? "Saving..."
                            : "Save Clinical Details"
                        }

                    </button>


                    <button
                        type="button"
                        onClick={
                            completeConsultation
                        }
                        disabled={
                            completing ||
                            consultation.status ===
                                "COMPLETED"
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50"
                    >

                        {completing
                            ? "Completing..."
                            : "Complete Consultation"
                        }

                    </button>

                </div>

            </div>

        </div>

    );

};


/* =========================================================
   SECTION HEADER
========================================================= */

const SectionHeader = ({
    title
}: {
    title: string;
}) => {

    return (

        <div className="px-6 py-4 border-b">

            <h2 className="text-lg font-bold text-gray-900">
                {title}
            </h2>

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
    value?: string | number;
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


/* =========================================================
   INPUT
========================================================= */

const Input = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    placeholder?: string;
}) => {

    return (

        <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>

            <input
                type={type}
                value={value}
                onChange={e =>
                    onChange(
                        e.target.value
                    )
                }
                placeholder={
                    placeholder
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

        </div>

    );

};


/* =========================================================
   SELECT
========================================================= */

const Select = ({
    label,
    value,
    onChange,
    options
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: string[];
}) => {

    return (

        <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>

            <select
                value={value}
                onChange={e =>
                    onChange(
                        e.target.value
                    )
                }
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >

                {options.map(
                    option => (

                        <option
                            key={option}
                            value={option}
                        >
                            {option}
                        </option>

                    )
                )}

            </select>

        </div>

    );

};



/* =========================================================
   DETAIL FIELD
========================================================= */

const DetailField = ({
    label,
    value,
    onChange,
    placeholder = "Not recorded",
    hint,
    multiline = false
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    hint?: string;
    multiline?: boolean;
}) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
            {label}
        </label>
        {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
        {multiline ? (
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        ) : (
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
        )}
    </div>
);

/* =========================================================
   TEXTAREA
========================================================= */

const Textarea = ({
    label,
    value,
    onChange,
    placeholder
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) => {

    return (

        <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>

            <textarea
                value={value}
                onChange={e =>
                    onChange(
                        e.target.value
                    )
                }
                placeholder={
                    placeholder
                }
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-y focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

        </div>

    );

};


export default DoctorConsultation;