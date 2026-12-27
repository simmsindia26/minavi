import usePatientAuthStore from "../../store/patientAuthStore";

const PatientHeader = () => {

    const patient = usePatientAuthStore(
        state => state.patient
    );

    return (

        <header className="bg-white border-b h-20 px-8 flex items-center justify-between">

            <div>

                <h2 className="text-2xl font-bold">

                    Welcome,

                    {" "}

                    {patient?.firstName}

                </h2>

                <p className="text-gray-500">

                    Patient ID : {patient?.patientId}

                </p>

            </div>

        </header>

    );

};

export default PatientHeader;