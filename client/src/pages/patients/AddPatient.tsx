import { useForm } from "react-hook-form";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddPatient = () => {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit
    } = useForm();

    const onSubmit = async (data: any) => {

        try {

            await api.post("/patients", data);

            toast.success("Patient Registered");

            navigate("/patients");

        } catch {

            toast.error("Something went wrong");

        }

    };

    return (

        <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-xl p-8 shadow space-y-5"
        >

            <h2 className="text-2xl font-bold">

                Register Patient

            </h2>

            <div className="grid grid-cols-2 gap-5">

                <input
                    {...register("firstName")}
                    placeholder="First Name"
                    className="border p-3 rounded-lg"
                />

                <input
                    {...register("lastName")}
                    placeholder="Last Name"
                    className="border p-3 rounded-lg"
                />

                <input
                    {...register("mobile")}
                    placeholder="Mobile"
                    className="border p-3 rounded-lg"
                />

                <input
                    {...register("age")}
                    placeholder="Age"
                    className="border p-3 rounded-lg"
                />

                <select
                    {...register("gender")}
                    className="border p-3 rounded-lg"
                >

                    <option>Male</option>

                    <option>Female</option>

                    <option>Other</option>

                </select>

                <input
                    {...register("bloodGroup")}
                    placeholder="Blood Group"
                    className="border p-3 rounded-lg"
                />

            </div>

            <textarea

                {...register("address")}

                placeholder="Address"

                className="border p-3 rounded-lg w-full"

            />

            <button

                className="bg-blue-600 text-white px-6 py-3 rounded-lg"

            >

                Save Patient

            </button>

        </form>

    );

};

export default AddPatient;