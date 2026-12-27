import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../api/axios";

const PatientProfile = () => {

    const { id } = useParams();

    const [patient, setPatient] = useState<any>(null);

    const [appointments, setAppointments] = useState([]);

    const [consultations, setConsultations] = useState([]);

    const [prescriptions, setPrescriptions] = useState([]);

    useEffect(() => {

        loadPatient();

    }, []);

    const enableLogin = async () => {

    try {

        const res = await api.patch(
            `/patients/${patient._id}/enable-login`
        );

        alert(
`Patient Login Created

Username: ${res.data.data.username}

Password: ${res.data.data.password}`
        );

        loadPatient();

    } catch (err: any) {

        alert(
            err.response?.data?.message ||
            "Failed"
        );

    }

};

    const loadPatient = async () => {

        try {

            const patientRes = await api.get(`/patients/${id}`);

            setPatient(patientRes.data.data);

            const appointmentRes = await api.get(`/appointments/patient/${id}`);

            setAppointments(appointmentRes.data.data || []);

            const consultationRes = await api.get(`/consultations/patient/${id}`);

            setConsultations(consultationRes.data.data || []);

            const prescriptionRes = await api.get(`/prescriptions/patient/${id}`);

            setPrescriptions(prescriptionRes.data.data || []);

        } catch (err) {

            console.log(err);

        }

    };

    if (!patient) return <div>Loading...</div>;

    return (

        <div className="space-y-6">

     <div className="bg-white rounded-xl shadow p-6">

    <div className="flex justify-between items-start">

        <div>

            <h2 className="text-3xl font-bold">

                {patient.firstName} {patient.lastName}

            </h2>

            <p className="text-gray-500">

                {patient.patientId}

            </p>

            <div className="mt-3">

                {

                    patient.hasLogin ?

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">

                        Login Enabled

                    </span>

                    :

                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full">

                        Login Disabled

                    </span>

                }

            </div>

        </div>

<div className="flex gap-3 flex-wrap">

    <Link
        to={`/patients/edit/${patient._id}`}
        className="bg-yellow-500 text-white px-4 py-2 rounded"
    >
        Edit Profile
    </Link>

    <Link
        to={`/patients/${patient._id}/medical-history`}
        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
    >
        Medical History
    </Link>

    <Link
        to={`/appointments/new?patient=${patient._id}`}
        className="bg-blue-600 text-white px-4 py-2 rounded"
    >
        Appointment
    </Link>

    {!patient.hasLogin && (
        <button
            onClick={enableLogin}
            className="bg-green-600 text-white px-4 py-2 rounded"
        >
            Enable Login
        </button>
    )}

</div>
    </div>

    <div className="grid grid-cols-4 gap-6 mt-8">

        <div>

            <p className="text-gray-500">

                Mobile

            </p>

            <h4>{patient.mobile}</h4>

        </div>

        <div>

            <p className="text-gray-500">

                Age

            </p>

            <h4>{patient.age}</h4>

        </div>

        <div>

            <p className="text-gray-500">

                Gender

            </p>

            <h4>{patient.gender}</h4>

        </div>

        <div>

            <p className="text-gray-500">

                Blood Group

            </p>

            <h4>{patient.bloodGroup || "-"}</h4>

        </div>

        <div>

            <p className="text-gray-500">

                Address

            </p>

            <h4>{patient.address || "-"}</h4>

        </div>

        <div>

            <p className="text-gray-500">

                Emergency Contact

            </p>

            <h4>{patient.emergencyContactNumber || "-"}</h4>

        </div>

    </div>

</div>

<div className="grid grid-cols-4 gap-5">

    <div className="bg-white rounded-xl p-5 shadow">

        <p>Total Visits</p>

        <h2 className="text-3xl font-bold">

            {consultations.length}

        </h2>

    </div>

    <div className="bg-white rounded-xl p-5 shadow">

        <p>Appointments</p>

        <h2 className="text-3xl font-bold">

            {appointments.length}

        </h2>

    </div>

    <div className="bg-white rounded-xl p-5 shadow">

        <p>Prescriptions</p>

        <h2 className="text-3xl font-bold">

            {prescriptions.length}

        </h2>

    </div>

    <div className="bg-white rounded-xl p-5 shadow">

        <p>Status</p>

        <h2 className="text-xl font-bold text-green-600">

            Active

        </h2>

    </div>

</div>

            <div className="grid grid-cols-3 gap-5">

                <div className="bg-white rounded-xl p-5 shadow">

                    <h3 className="font-semibold mb-4">

                        Appointments

                    </h3>

                    {

                        appointments.length === 0 ?

                            <p>No Records</p>

                            :

                            appointments.map((item: any) => (

                                <div
                                    key={item._id}
                                    className="border-b py-3"
                                >

                                    <p>

                                        {new Date(item.appointmentDate).toLocaleDateString()}

                                    </p>

                                    <small>

                                        {item.status}

                                    </small>

                                </div>

                            ))

                    }

                </div>

                <div className="bg-white rounded-xl p-5 shadow">

                    <h3 className="font-semibold mb-4">

                        Consultations

                    </h3>

                    {

                        consultations.length === 0 ?

                            <p>No Records</p>

                            :

                            consultations.map((item: any) => (

                                <div
                                    key={item._id}
                                    className="border-b py-3"
                                >

                                    <p>

                                        {item.diagnosis?.join(", ")}

                                    </p>

                                    <small>

                                        {new Date(item.createdAt).toLocaleDateString()}

                                    </small>

                                </div>

                            ))

                    }

                </div>

                <div className="bg-white rounded-xl p-5 shadow">

                    <h3 className="font-semibold mb-4">

                        Prescriptions

                    </h3>

                    {

                        prescriptions.length === 0 ?

                            <p>No Records</p>

                            :

                            prescriptions.map((item: any) => (

                                <div
                                    key={item._id}
                                    className="border-b py-3 flex justify-between"
                                >

                                    <div>

                                        <p>

                                            {new Date(item.createdAt).toLocaleDateString()}

                                        </p>

                                        <small>

                                            {item.medicines?.length} Medicines

                                        </small>

                                    </div>

                                    <a

                                        href={`http://localhost:5000/api/prescriptions/${item._id}/print`}

                                        target="_blank"

                                    >

                                        Print

                                    </a>

                                </div>

                            ))

                    }

                </div>
                <div className="bg-white rounded-xl shadow p-6">

    <h3 className="text-xl font-semibold mb-5">

        Patient Portal

    </h3>

    <div className="flex items-center justify-between">

        <div>

            <p className="text-gray-500">

                Login Status

            </p>

            {

                patient.hasLogin ?

                <span className="text-green-600 font-semibold">

                    Enabled

                </span>

                :

                <span className="text-red-600 font-semibold">

                    Disabled

                </span>

            }

        </div>

        <div className="flex gap-3">

            {

                patient.hasLogin ?

                <button

                    onClick={enableLogin}

                    className="bg-yellow-500 text-white px-5 py-2 rounded-lg"

                >

                    Reset Password

                </button>

                :

                <button

                    onClick={enableLogin}

                    className="bg-green-600 text-white px-5 py-2 rounded-lg"

                >

                    Enable Login

                </button>

            }

        </div>

    </div>

</div>

            </div>

        </div>

    );

};

export default PatientProfile;