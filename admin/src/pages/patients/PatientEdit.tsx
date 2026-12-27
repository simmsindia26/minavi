import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

interface PatientForm {
    patientId: string;
    firstName: string;
    lastName: string;
    mobile: string;
    email: string;
    dateOfBirth: string;
    age: number | "";
    gender: string;
    bloodGroup: string;
    address: string;
    emergencyContactName: string;
    emergencyContactNumber: string;
}

const PatientEdit = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState<PatientForm>({
        patientId: "",
        firstName: "",
        lastName: "",
        mobile: "",
        email: "",
        dateOfBirth: "",
        age: "",
        gender: "",
        bloodGroup: "",
        address: "",
        emergencyContactName: "",
        emergencyContactNumber: ""
    });

    /* ==========================
       Load Patient
    ========================== */

    useEffect(() => {

        if (!id) return;

        loadPatient();

    }, [id]);

    const loadPatient = async () => {

        try {

            setLoading(true);

            const res = await api.get(
                `/patients/${id}`
            );

            const patient = res.data.data;

            setForm({
                patientId: patient.patientId || "",
                firstName: patient.firstName || "",
                lastName: patient.lastName || "",
                mobile: patient.mobile || "",
                email: patient.email || "",
                dateOfBirth: patient.dateOfBirth
                    ? patient.dateOfBirth.substring(0, 10)
                    : "",
                age: patient.age ?? "",
                gender: patient.gender || "",
                bloodGroup: patient.bloodGroup || "",
                address: patient.address || "",
                emergencyContactName:
                    patient.emergencyContactName || "",
                emergencyContactNumber:
                    patient.emergencyContactNumber || ""
            });

        } catch (err: any) {

            console.error(err);

            toast.error(
                err.response?.data?.message ||
                "Unable to load patient"
            );

        } finally {

            setLoading(false);

        }

    };

    /* ==========================
       Handle Change
    ========================== */

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]:
                name === "age"
                    ? value === ""
                        ? ""
                        : Number(value)
                    : value
        }));

    };

    /* ==========================
       Save Patient
    ========================== */

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        if (!id) {

            toast.error(
                "Patient ID missing"
            );

            return;

        }

        if (!form.firstName.trim()) {

            toast.error(
                "First name is required"
            );

            return;

        }

        if (!form.mobile.trim()) {

            toast.error(
                "Mobile number is required"
            );

            return;

        }

        if (!form.gender) {

            toast.error(
                "Please select gender"
            );

            return;

        }

        try {

            setSaving(true);

            await api.put(
                `/patients/${id}`,
                form
            );

            toast.success(
                "Patient details updated"
            );

            navigate(
                `/patients/${id}`
            );

        } catch (err: any) {

            console.error(err);

            toast.error(
                err.response?.data?.message ||
                "Unable to update patient"
            );

        } finally {

            setSaving(false);

        }

    };

    /* ==========================
       Loading
    ========================== */

    if (loading) {

        return (

            <div className="flex justify-center items-center min-h-[400px]">

                <p className="text-gray-500">
                    Loading patient details...
                </p>

            </div>

        );

    }

    /* ==========================
       UI
    ========================== */

    return (

        <div className="max-w-5xl mx-auto space-y-6">

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-3xl font-bold">

                        Edit Patient

                    </h1>

                    <p className="text-gray-500 mt-1">

                        Update patient information

                    </p>

                </div>

                <button
                    type="button"
                    onClick={() =>
                        navigate(`/patients/${id}`)
                    }
                    className="border border-gray-300 px-5 py-2.5 rounded-lg hover:bg-gray-50"
                >

                    Back to Profile

                </button>

            </div>


            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >

                {/* ==========================
                    Basic Information
                ========================== */}

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-xl font-semibold mb-6">

                        Basic Information

                    </h2>

                    <div className="grid md:grid-cols-2 gap-5">

                        {/* Patient ID */}

                        <div>

                            <label className="block font-medium mb-2">

                                Patient ID

                            </label>

                            <input
                                type="text"
                                value={form.patientId}
                                disabled
                                className="w-full border rounded-lg p-3 bg-gray-100 text-gray-500"
                            />

                            <p className="text-xs text-gray-400 mt-1">

                                Patient ID cannot be changed.

                            </p>

                        </div>


                        {/* First Name */}

                        <div>

                            <label className="block font-medium mb-2">

                                First Name
                                <span className="text-red-500">
                                    {" "}*
                                </span>

                            </label>

                            <input
                                type="text"
                                name="firstName"
                                value={form.firstName}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="First name"
                            />

                        </div>


                        {/* Last Name */}

                        <div>

                            <label className="block font-medium mb-2">

                                Last Name

                            </label>

                            <input
                                type="text"
                                name="lastName"
                                value={form.lastName}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="Last name"
                            />

                        </div>


                        {/* Mobile */}

                        <div>

                            <label className="block font-medium mb-2">

                                Mobile
                                <span className="text-red-500">
                                    {" "}*
                                </span>

                            </label>

                            <input
                                type="tel"
                                name="mobile"
                                value={form.mobile}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="Mobile number"
                            />

                        </div>


                        {/* Email */}

                        <div>

                            <label className="block font-medium mb-2">

                                Email

                            </label>

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="Email address"
                            />

                        </div>


                        {/* Date of Birth */}

                        <div>

                            <label className="block font-medium mb-2">

                                Date of Birth

                            </label>

                            <input
                                type="date"
                                name="dateOfBirth"
                                value={form.dateOfBirth}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                            />

                        </div>


                        {/* Age */}

                        <div>

                            <label className="block font-medium mb-2">

                                Age

                            </label>

                            <input
                                type="number"
                                name="age"
                                min="0"
                                max="120"
                                value={form.age}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="Age"
                            />

                        </div>


                        {/* Gender */}

                        <div>

                            <label className="block font-medium mb-2">

                                Gender
                                <span className="text-red-500">
                                    {" "}*
                                </span>

                            </label>

                            <select
                                name="gender"
                                value={form.gender}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 bg-white"
                            >

                                <option value="">
                                    Select Gender
                                </option>

                                <option value="Male">
                                    Male
                                </option>

                                <option value="Female">
                                    Female
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>

                        </div>


                        {/* Blood Group */}

                        <div>

                            <label className="block font-medium mb-2">

                                Blood Group

                            </label>

                            <select
                                name="bloodGroup"
                                value={form.bloodGroup}
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3 bg-white"
                            >

                                <option value="">
                                    Select Blood Group
                                </option>

                                <option value="A+">
                                    A+
                                </option>

                                <option value="A-">
                                    A-
                                </option>

                                <option value="B+">
                                    B+
                                </option>

                                <option value="B-">
                                    B-
                                </option>

                                <option value="AB+">
                                    AB+
                                </option>

                                <option value="AB-">
                                    AB-
                                </option>

                                <option value="O+">
                                    O+
                                </option>

                                <option value="O-">
                                    O-
                                </option>

                            </select>

                        </div>

                    </div>

                </div>


                {/* ==========================
                    Address
                ========================== */}

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-xl font-semibold mb-6">

                        Address

                    </h2>

                    <div>

                        <label className="block font-medium mb-2">

                            Address

                        </label>

                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            rows={4}
                            className="w-full border rounded-lg p-3 resize-none"
                            placeholder="Enter patient's complete address"
                        />

                    </div>

                </div>


                {/* ==========================
                    Emergency Contact
                ========================== */}

                <div className="bg-white rounded-xl shadow p-6">

                    <h2 className="text-xl font-semibold mb-6">

                        Emergency Contact

                    </h2>

                    <div className="grid md:grid-cols-2 gap-5">

                        <div>

                            <label className="block font-medium mb-2">

                                Contact Name

                            </label>

                            <input
                                type="text"
                                name="emergencyContactName"
                                value={
                                    form.emergencyContactName
                                }
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="Emergency contact name"
                            />

                        </div>

                        <div>

                            <label className="block font-medium mb-2">

                                Contact Number

                            </label>

                            <input
                                type="tel"
                                name="emergencyContactNumber"
                                value={
                                    form.emergencyContactNumber
                                }
                                onChange={handleChange}
                                className="w-full border rounded-lg p-3"
                                placeholder="Emergency contact number"
                            />

                        </div>

                    </div>

                </div>


                {/* ==========================
                    Actions
                ========================== */}

                <div className="bg-white rounded-xl shadow p-6">

                    <div className="flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={() =>
                                navigate(`/patients/${id}`)
                            }
                            disabled={saving}
                            className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50"
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            disabled={saving}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-7 py-3 rounded-lg font-medium"
                        >

                            {saving
                                ? "Saving..."
                                : "Save Changes"
                            }

                        </button>

                    </div>

                </div>

            </form>

        </div>

    );

};

export default PatientEdit;