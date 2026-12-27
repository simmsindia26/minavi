import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";

interface Patient {

    _id: string;

    patientId: string;

    firstName: string;

    lastName: string;

    age?: number;

    gender: string;

    mobile: string;

}

const PatientList = () => {

    const [patients, setPatients] =
        useState<Patient[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");


    const fetchPatients = async () => {

        try {

            setLoading(true);

            const url = search.trim()

                ? `/patients/search?search=${encodeURIComponent(
                    search.trim()
                )}`

                : "/patients";


            const res =
                await api.get(url);


            setPatients(
                res.data?.data || []
            );

        }

        catch (err: any) {

            console.error(err);

            toast.error(

                err.response?.data?.message ||

                "Unable to load patients"

            );

        }

        finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchPatients();

    }, []);


    return (

        <div className="space-y-6">

            {/* Header */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold">

                        Patients

                    </h1>

                    <p className="text-gray-500 mt-1">

                        Manage registered patients

                    </p>

                </div>


                <Link

                    to="/patients/new"

                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg font-medium"

                >

                    + Add Patient

                </Link>

            </div>


            {/* Search */}

            <div className="bg-white rounded-xl shadow p-5">

                <div className="flex flex-col md:flex-row gap-3">

                    <input

                        type="text"

                        placeholder="Search by Patient ID, name or mobile..."

                        className="border rounded-lg px-4 py-3 flex-1"

                        value={search}

                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }

                        onKeyDown={(e) => {

                            if (
                                e.key === "Enter"
                            ) {

                                fetchPatients();

                            }

                        }}

                    />


                    <button

                        type="button"

                        onClick={fetchPatients}

                        className="bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-medium"

                    >

                        Search

                    </button>


                    {search && (

                        <button

                            type="button"

                            onClick={() => {

                                setSearch("");

                                setTimeout(
                                    () => {
                                        fetchPatients();
                                    },
                                    0
                                );

                            }}

                            className="border px-6 py-3 rounded-lg"

                        >

                            Clear

                        </button>

                    )}

                </div>

            </div>


            {/* Patient Table */}

            <div className="bg-white rounded-xl shadow overflow-hidden">

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-slate-100">

                            <tr>

                                <th className="text-left p-4">

                                    Patient ID

                                </th>

                                <th className="text-left p-4">

                                    Name

                                </th>

                                <th className="text-left p-4">

                                    Age

                                </th>

                                <th className="text-left p-4">

                                    Gender

                                </th>

                                <th className="text-left p-4">

                                    Mobile

                                </th>

                                <th className="text-center p-4">

                                    Action

                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {loading ? (

                                <tr>

                                    <td

                                        colSpan={6}

                                        className="text-center p-10"

                                    >

                                        Loading patients...

                                    </td>

                                </tr>

                            ) : patients.length === 0 ? (

                                <tr>

                                    <td

                                        colSpan={6}

                                        className="text-center p-10 text-gray-500"

                                    >

                                        No patients found.

                                    </td>

                                </tr>

                            ) : (

                                patients.map(
                                    patient => (

                                        <tr

                                            key={
                                                patient._id
                                            }

                                            className="border-b hover:bg-gray-50"

                                        >

                                            <td className="p-4">

                                                <span className="font-semibold text-blue-600">

                                                    {
                                                        patient.patientId
                                                    }

                                                </span>

                                            </td>


                                            <td className="p-4">

                                                <div className="font-semibold">

                                                    {
                                                        patient.firstName
                                                    }{" "}

                                                    {
                                                        patient.lastName
                                                    }

                                                </div>

                                            </td>


                                            <td className="p-4">

                                                {
                                                    patient.age ||
                                                    "-"
                                                }

                                            </td>


                                            <td className="p-4">

                                                {
                                                    patient.gender
                                                }

                                            </td>


                                            <td className="p-4">

                                                {
                                                    patient.mobile
                                                }

                                            </td>


                                            <td className="p-4 text-center">

                                                <Link

                                                    to={`/patients/${patient._id}`}

                                                    className="text-blue-600 hover:text-blue-800 font-medium"

                                                >

                                                    View Profile

                                                </Link>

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

export default PatientList;