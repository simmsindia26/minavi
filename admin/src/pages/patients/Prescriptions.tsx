import { useEffect, useState } from "react";
import api from "../../api/axios";


interface Medicine {

    name?: string;

    medicineName?: string;

    dosage?: string;

    dose?: string;

    frequency?: string;

    duration?: string;

    instructions?: string;

}


interface Prescription {

    _id: string;

    medicines: Medicine[];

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


    useEffect(() => {

        loadPrescriptions();

    }, []);


    /* =====================================================
       LOAD PRESCRIPTIONS
    ===================================================== */

    const loadPrescriptions = async () => {

        try {

            const res =
                await api.get(
                    "/patient/prescriptions"
                );


            setPrescriptions(
                res.data?.data || []
            );

        }

        catch (err) {

            console.error(
                "Prescription error:",
                err
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="p-6">

                <p className="text-gray-500">

                    Loading medicines...

                </p>

            </div>

        );

    }


    /* =====================================================
       ALL MEDICINES
    ===================================================== */

    const medicines =
        prescriptions.flatMap(
            prescription =>
                prescription.medicines || []
        );


    /* =====================================================
       RENDER
    ===================================================== */

    return (

        <div className="space-y-6">

            {/* =========================================
                HEADER
            ========================================= */}

            <div>

                <h1 className="text-3xl font-bold">

                    My Medicines

                </h1>

                <p className="text-gray-500 mt-1">

                    Medicines prescribed to you.

                </p>

            </div>


            {/* =========================================
                MEDICINES
            ========================================= */}

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow
                    overflow-hidden
                "
            >

                {medicines.length === 0 ? (

                    <div
                        className="
                            text-center
                            py-16
                            text-gray-500
                        "
                    >

                        No medicines found.

                    </div>

                ) : (

                    <div className="divide-y">

                        {medicines.map(
                            (medicine, index) => {

                                const medicineName =
                                    medicine.name ||
                                    medicine.medicineName ||
                                    "Medicine";


                                const dosage =
                                    medicine.dosage ||
                                    medicine.dose ||
                                    "";


                                return (

                                    <div
                                        key={index}
                                        className="
                                            p-5
                                            hover:bg-gray-50
                                            transition
                                        "
                                    >

                                        <div
                                            className="
                                                flex
                                                flex-col
                                                md:flex-row
                                                md:items-center
                                                md:justify-between
                                                gap-4
                                            "
                                        >

                                            {/* MEDICINE NAME */}

                                            <div>

                                                <h2
                                                    className="
                                                        text-lg
                                                        font-semibold
                                                        text-gray-900
                                                    "
                                                >

                                                    {medicineName}

                                                </h2>


                                                {dosage && (

                                                    <p
                                                        className="
                                                            text-gray-600
                                                            mt-1
                                                        "
                                                    >

                                                        {dosage}

                                                    </p>

                                                )}

                                            </div>


                                            {/* DETAILS */}

                                            <div
                                                className="
                                                    flex
                                                    flex-wrap
                                                    gap-2
                                                "
                                            >

                                                {medicine.frequency && (

                                                    <span
                                                        className="
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            bg-blue-100
                                                            text-blue-700
                                                            text-sm
                                                        "
                                                    >

                                                        {
                                                            medicine.frequency
                                                        }

                                                    </span>

                                                )}


                                                {medicine.duration && (

                                                    <span
                                                        className="
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            bg-green-100
                                                            text-green-700
                                                            text-sm
                                                        "
                                                    >

                                                        {
                                                            medicine.duration
                                                        }

                                                    </span>

                                                )}

                                            </div>

                                        </div>


                                        {/* INSTRUCTIONS */}

                                        {medicine.instructions && (

                                            <div
                                                className="
                                                    mt-3
                                                    text-sm
                                                    text-gray-500
                                                "
                                            >

                                                <span className="font-medium">

                                                    Instructions:

                                                </span>{" "}

                                                {
                                                    medicine.instructions
                                                }

                                            </div>

                                        )}

                                    </div>

                                );

                            }
                        )}

                    </div>

                )}

            </div>

        </div>

    );

};


export default Prescriptions;