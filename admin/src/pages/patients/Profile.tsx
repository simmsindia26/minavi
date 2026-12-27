import { useEffect, useState } from "react";
import { Edit, Save, X } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface Patient {

    patientId: string;

    firstName: string;

    lastName: string;

    gender: string;

    age: number;

    dob: string;

    mobile: string;

    email: string;

    bloodGroup: string;

    occupation: string;

    address: string;

    city: string;

    state: string;

    pincode: string;

    emergencyContactName: string;

    emergencyContactNumber: string;

    allergies: string[];

    medicalHistory: string[];

    currentMedications: string[];

}

const Profile = () => {

    const [patient, setPatient] = useState<Patient | null>(null);

    const [editing, setEditing] = useState(false);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const res = await api.get("/patient/profile");

            setPatient(res.data.data);

        }

        catch {

            toast.error("Unable to load profile");

        }

    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {

        if (!patient) return;

        setPatient({

            ...patient,

            [e.target.name]: e.target.value

        });

    };

    const saveProfile = async () => {

        try {

            const res = await api.put(
                "/patient/profile",
                patient
            );

            setPatient(res.data.data);

            setEditing(false);

            toast.success("Profile Updated");

        }

        catch {

            toast.error("Unable to update profile");

        }

    };

    if (!patient) {

        return <div>Loading...</div>;

    }

    return (

        <div className="max-w-6xl mx-auto space-y-6">

            <div className="bg-white rounded-2xl shadow p-8">

                <div className="flex justify-between items-center">

                    <div>

                        <h1 className="text-3xl font-bold">

                            My Profile

                        </h1>

                        <p className="text-gray-500">

                            Patient ID : {patient.patientId}

                        </p>

                    </div>

                    {

                        editing ?

                        <div className="flex gap-3">

                            <button

                                onClick={saveProfile}

                                className="bg-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2"

                            >

                                <Save size={18}/>

                                Save

                            </button>

                            <button

                                onClick={() => {

                                    setEditing(false);

                                    loadProfile();

                                }}

                                className="bg-red-500 text-white px-5 py-2 rounded-lg flex items-center gap-2"

                            >

                                <X size={18}/>

                                Cancel

                            </button>

                        </div>

                        :

                        <button

                            onClick={() => setEditing(true)}

                            className="bg-blue-600 text-white px-5 py-2 rounded-lg flex items-center gap-2"

                        >

                            <Edit size={18}/>

                            Edit Profile

                        </button>

                    }

                </div>

            </div>

            <div className="bg-white rounded-2xl shadow p-8">

                <h2 className="text-xl font-bold mb-6">

                    Personal Details

                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                    <input
                        name="firstName"
                        value={patient.firstName}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="First Name"
                    />

                    <input
                        name="lastName"
                        value={patient.lastName}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="Last Name"
                    />

                    <input
                        name="mobile"
                        value={patient.mobile}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="email"
                        value={patient.email}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="Email"
                    />

                    <input
                        name="gender"
                        value={patient.gender}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="age"
                        value={patient.age}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="bloodGroup"
                        value={patient.bloodGroup || ""}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="Blood Group"
                    />

                    <input
                        name="occupation"
                        value={patient.occupation || ""}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="Occupation"
                    />

                </div>

            </div>

            <div className="bg-white rounded-2xl shadow p-8">

                <h2 className="text-xl font-bold mb-6">

                    Address

                </h2>

                <textarea

                    name="address"

                    value={patient.address || ""}

                    onChange={handleChange}

                    disabled={!editing}

                    rows={4}

                    className="w-full border rounded-lg p-3"

                />

                <div className="grid md:grid-cols-3 gap-5 mt-5">

                    <input
                        name="city"
                        value={patient.city || ""}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="City"
                    />

                    <input
                        name="state"
                        value={patient.state || ""}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="State"
                    />

                    <input
                        name="pincode"
                        value={patient.pincode || ""}
                        onChange={handleChange}
                        disabled={!editing}
                        className="border rounded-lg p-3"
                        placeholder="Pincode"
                    />

                </div>

            </div>

            <div className="bg-white rounded-2xl shadow p-8">

                <h2 className="text-xl font-bold mb-6">

                    Emergency Contact

                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                    <input

                        name="emergencyContactName"

                        value={patient.emergencyContactName || ""}

                        onChange={handleChange}

                        disabled={!editing}

                        className="border rounded-lg p-3"

                        placeholder="Contact Name"

                    />

                    <input

                        name="emergencyContactNumber"

                        value={patient.emergencyContactNumber || ""}

                        onChange={handleChange}

                        disabled={!editing}

                        className="border rounded-lg p-3"

                        placeholder="Contact Number"

                    />

                </div>

            </div>

        </div>

    );

};

export default Profile;