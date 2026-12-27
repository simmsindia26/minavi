import useDoctorAuthStore from "../../store/doctorAuthStore";

const DoctorHeader = () => {

    const doctor = useDoctorAuthStore(
        state => state.doctor
    );

    return (

        <header className="bg-white h-20 border-b px-8 flex justify-between items-center">

            <div>

                <h2 className="text-2xl font-bold">

                    Welcome,

                    {" "}

                    Dr.

                    {" "}

                    {doctor?.firstName}

                </h2>

                <p className="text-gray-500">

                    {doctor?.doctorId}

                </p>

            </div>

            <div className="text-right">

                <p className="font-semibold">

                    {doctor?.department}

                </p>

                <small className="text-gray-500">

                    {doctor?.specialization}

                </small>

            </div>

        </header>

    );

};

export default DoctorHeader;