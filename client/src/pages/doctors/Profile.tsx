import { useEffect, useState } from "react";
import { Edit, Save, X } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const DoctorProfile = () => {

    const [doctor, setDoctor] = useState<any>(null);

    const [editing, setEditing] = useState(false);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const res = await api.get(
                "/doctor/profile"
            );

            setDoctor(
                res.data.data
            );

        }

        catch {

            toast.error(
                "Unable to load profile"
            );

        }

    };

    const handleChange = (

        e: any

    ) => {

        setDoctor({

            ...doctor,

            [e.target.name]:
                e.target.value

        });

    };

    const save = async () => {

        try {

            const res = await api.put(

                "/doctor/profile",

                doctor

            );

            setDoctor(
                res.data.data
            );

            setEditing(false);

            toast.success(
                "Profile Updated"
            );

        }

        catch {

            toast.error(
                "Unable to update profile"
            );

        }

    };

    if (!doctor)

        return <div>Loading...</div>;

    return (

        <div className="max-w-7xl mx-auto space-y-6">

            <div className="bg-white rounded-xl shadow p-8">

                <div className="flex justify-between">

                    <div>

                        <h2 className="text-3xl font-bold">

                            Dr. {doctor.firstName} {doctor.lastName}

                        </h2>

                        <p className="text-gray-500">

                            {doctor.doctorId}

                        </p>

                    </div>

                    {

                        editing ?

                        <div className="flex gap-3">

                            <button

                                onClick={save}

                                className="bg-green-600 text-white px-5 py-2 rounded flex items-center gap-2"

                            >

                                <Save size={18}/>

                                Save

                            </button>

                            <button

                                onClick={()=>{

                                    setEditing(false);

                                    loadProfile();

                                }}

                                className="bg-red-600 text-white px-5 py-2 rounded flex items-center gap-2"

                            >

                                <X size={18}/>

                                Cancel

                            </button>

                        </div>

                        :

                        <button

                            onClick={()=>

                                setEditing(true)

                            }

                            className="bg-blue-600 text-white px-5 py-2 rounded flex items-center gap-2"

                        >

                            <Edit size={18}/>

                            Edit

                        </button>

                    }

                </div>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

                <h2 className="text-xl font-bold mb-6">

                    Personal Details

                </h2>

                <div className="grid md:grid-cols-2 gap-5">

                    <input
                        name="firstName"
                        value={doctor.firstName}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="lastName"
                        value={doctor.lastName}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="mobile"
                        value={doctor.mobile}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="email"
                        value={doctor.email}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="gender"
                        value={doctor.gender}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="qualification"
                        value={doctor.qualification}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="department"
                        value={doctor.department}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="specialization"
                        value={doctor.specialization}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="experience"
                        value={doctor.experience}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="consultationFee"
                        value={doctor.consultationFee}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="registrationNumber"
                        value={doctor.registrationNumber}
                        disabled
                        className="border rounded-lg p-3 bg-gray-100"
                    />

                    <input
                        name="languages"
                        value={doctor.languages?.join(", ")}
                        disabled={!editing}
                        onChange={(e)=>{

                            setDoctor({

                                ...doctor,

                                languages:

                                e.target.value

                                .split(",")

                                .map((i:string)=>

                                    i.trim()

                                )

                            });

                        }}
                        className="border rounded-lg p-3"
                    />

                </div>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

                <h2 className="text-xl font-bold mb-5">

                    Biography

                </h2>

                <textarea

                    rows={5}

                    name="biography"

                    value={doctor.biography}

                    disabled={!editing}

                    onChange={handleChange}

                    className="w-full border rounded-lg p-3"

                />

            </div>

            <div className="bg-white rounded-xl shadow p-8">

                <h2 className="text-xl font-bold mb-5">

                    Address

                </h2>

                <textarea

                    rows={4}

                    name="address"

                    value={doctor.address}

                    disabled={!editing}

                    onChange={handleChange}

                    className="w-full border rounded-lg p-3"

                />

                <div className="grid md:grid-cols-3 gap-5 mt-5">

                    <input
                        name="city"
                        value={doctor.city}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="state"
                        value={doctor.state}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                    <input
                        name="pincode"
                        value={doctor.pincode}
                        disabled={!editing}
                        onChange={handleChange}
                        className="border rounded-lg p-3"
                    />

                </div>

            </div>

        </div>

    );

};

export default DoctorProfile;