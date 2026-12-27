import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";


interface MedicalHistoryData {

    allergies: string[];

    chronicDiseases: string[];

    previousSurgeries: string[];

    currentMedications: string[];

    familyHistory: string;

    notes: string;

}


interface PatientData {

    patientId: string;

    firstName: string;

    lastName: string;

}


const MedicalHistory = () => {

    const { id } = useParams();

    const navigate = useNavigate();


    const [patient, setPatient] =
        useState<PatientData | null>(null);


    const [history, setHistory] =
        useState<MedicalHistoryData>({

            allergies: [],

            chronicDiseases: [],

            previousSurgeries: [],

            currentMedications: [],

            familyHistory: "",

            notes: ""

        });


    const [loading, setLoading] =
        useState(true);


    const [saving, setSaving] =
        useState(false);


    useEffect(() => {

        loadHistory();

    }, [id]);


    const loadHistory = async () => {

        try {

            setLoading(true);


            const res = await api.get(
                `/patients/${id}/medical-history`
            );


            const data = res.data.data;


            setPatient({

                patientId: data.patientId,

                firstName: data.firstName,

                lastName: data.lastName

            });


            setHistory({

                allergies:
                    data.medicalHistory?.allergies || [],

                chronicDiseases:
                    data.medicalHistory?.chronicDiseases || [],

                previousSurgeries:
                    data.medicalHistory?.previousSurgeries || [],

                currentMedications:
                    data.medicalHistory?.currentMedications || [],

                familyHistory:
                    data.medicalHistory?.familyHistory || "",

                notes:
                    data.medicalHistory?.notes || ""

            });

        }

        catch (err: any) {

            console.error(err);

            toast.error(

                err.response?.data?.message ||

                "Unable to load medical history"

            );

        }

        finally {

            setLoading(false);

        }

    };


    const updateArrayField = (

        field:
            "allergies" |
            "chronicDiseases" |
            "previousSurgeries" |
            "currentMedications",

        value: string

    ) => {

        setHistory({

            ...history,

            [field]:

                value
                    .split("\n")
                    .map(item => item.trim())
                    .filter(Boolean)

        });

    };


    const arrayToText = (
        values: string[]
    ) => {

        return values.join("\n");

    };


    const saveHistory = async () => {

        try {

            setSaving(true);


            await api.put(

                `/patients/${id}/medical-history`,

                history

            );


            toast.success(
                "Medical history updated"
            );


        }

        catch (err: any) {

            console.error(err);

            toast.error(

                err.response?.data?.message ||

                "Unable to update medical history"

            );

        }

        finally {

            setSaving(false);

        }

    };


    if (loading) {

        return (

            <div className="p-8">

                Loading medical history...

            </div>

        );

    }


    return (

        <div className="max-w-6xl mx-auto space-y-6">


            {/* ==========================
                Header
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>

                        <h1 className="text-3xl font-bold">

                            Medical History

                        </h1>


                        {patient && (

                            <p className="text-gray-500 mt-1">

                                {patient.firstName}{" "}

                                {patient.lastName}

                                {" · "}

                                {patient.patientId}

                            </p>

                        )}

                    </div>


                    <div className="flex gap-3">

                        <button

                            type="button"

                            onClick={() =>
                                navigate(
                                    `/patients/${id}`
                                )
                            }

                            className="border border-gray-300 px-5 py-2.5 rounded-lg hover:bg-gray-50"

                        >

                            Back to Profile

                        </button>


                        <button

                            type="button"

                            onClick={saveHistory}

                            disabled={saving}

                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium disabled:opacity-60"

                        >

                            {saving
                                ? "Saving..."
                                : "Save History"}

                        </button>

                    </div>

                </div>

            </div>


            {/* ==========================
                Allergies
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold">

                    Allergies

                </h2>

                <p className="text-sm text-gray-500 mt-1 mb-4">

                    List known drug, food or environmental
                    allergies.

                </p>


                <textarea

                    value={arrayToText(
                        history.allergies
                    )}

                    onChange={(e) =>
                        updateArrayField(
                            "allergies",
                            e.target.value
                        )
                    }

                    rows={4}

                    placeholder={
                        "Penicillin\nDust\nPeanuts"
                    }

                    className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none"

                />

                <p className="text-xs text-gray-400 mt-2">

                    Enter one item per line.

                </p>

            </div>


            {/* ==========================
                Chronic Diseases
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold">

                    Chronic Diseases

                </h2>

                <p className="text-sm text-gray-500 mt-1 mb-4">

                    Long-term or existing medical conditions.

                </p>


                <textarea

                    value={arrayToText(
                        history.chronicDiseases
                    )}

                    onChange={(e) =>
                        updateArrayField(
                            "chronicDiseases",
                            e.target.value
                        )
                    }

                    rows={4}

                    placeholder={
                        "Diabetes\nHypertension\nAsthma"
                    }

                    className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none"

                />

            </div>


            {/* ==========================
                Previous Surgeries
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold">

                    Previous Surgeries

                </h2>

                <p className="text-sm text-gray-500 mt-1 mb-4">

                    Record previous surgeries or major
                    procedures.

                </p>


                <textarea

                    value={arrayToText(
                        history.previousSurgeries
                    )}

                    onChange={(e) =>
                        updateArrayField(
                            "previousSurgeries",
                            e.target.value
                        )
                    }

                    rows={4}

                    placeholder={
                        "Appendectomy - 2022\nKnee surgery - 2024"
                    }

                    className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none"

                />

            </div>


            {/* ==========================
                Current Medications
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold">

                    Current Medications

                </h2>

                <p className="text-sm text-gray-500 mt-1 mb-4">

                    Medications currently being taken by
                    the patient.

                </p>


                <textarea

                    value={arrayToText(
                        history.currentMedications
                    )}

                    onChange={(e) =>
                        updateArrayField(
                            "currentMedications",
                            e.target.value
                        )
                    }

                    rows={4}

                    placeholder={
                        "Metformin 500mg\nAmlodipine 5mg"
                    }

                    className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none"

                />

            </div>


            {/* ==========================
                Family History
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold">

                    Family History

                </h2>

                <p className="text-sm text-gray-500 mt-1 mb-4">

                    Relevant family medical history.

                </p>


                <textarea

                    value={history.familyHistory}

                    onChange={(e) =>
                        setHistory({

                            ...history,

                            familyHistory:
                                e.target.value

                        })
                    }

                    rows={5}

                    placeholder="Father has hypertension. Mother has diabetes."

                    className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none"

                />

            </div>


            {/* ==========================
                Additional Notes
            ========================== */}

            <div className="bg-white rounded-xl shadow p-6">

                <h2 className="text-xl font-semibold">

                    Medical Notes

                </h2>

                <p className="text-sm text-gray-500 mt-1 mb-4">

                    Additional important medical information.

                </p>


                <textarea

                    value={history.notes}

                    onChange={(e) =>
                        setHistory({

                            ...history,

                            notes: e.target.value

                        })
                    }

                    rows={6}

                    placeholder="Additional medical information..."

                    className="w-full border rounded-lg p-4 focus:ring-2 focus:ring-blue-500 outline-none"

                />

            </div>


            {/* ==========================
                Bottom Save
            ========================== */}

            <div className="flex justify-end pb-8">

                <button

                    type="button"

                    onClick={saveHistory}

                    disabled={saving}

                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-60"

                >

                    {saving
                        ? "Saving..."
                        : "Save Medical History"}

                </button>

            </div>


        </div>

    );

};


export default MedicalHistory;