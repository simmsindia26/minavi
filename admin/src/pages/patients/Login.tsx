import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";
import usePatientAuthStore from "../../store/patientAuthStore";

interface PatientLoginForm {
    patientId: string;
    password: string;
}

const PatientLogin = () => {

    const navigate = useNavigate();

    const login = usePatientAuthStore(
        state => state.login
    );

    const {

        register,

        handleSubmit,

        formState: {
            errors,
            isSubmitting
        }

    } = useForm<PatientLoginForm>();

    const onSubmit = async (data: PatientLoginForm) => {

        try {

            const res = await api.post(
                "/patient-auth/login",
                data
            );

            login(
                res.data.data.patient,
                res.data.data.token
            );

            toast.success("Login Successful");

            if (res.data.data.mustChangePassword) {

                navigate("/patient/change-password");

                return;

            }

            navigate("/patient/dashboard");

        }

        catch (err: any) {

            toast.error(
                err.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-blue-700">

                        Minavi Health Care

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Patient Portal

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

                    <div>

                        <label className="block mb-2">

                            Patient ID

                        </label>

                        <input

                            {...register("patientId", {
                                required: "Patient ID is required"
                            })}

                            className="w-full border rounded-lg p-3"

                            placeholder="001-25-07-26"

                        />

                        {

                            errors.patientId &&

                            <p className="text-red-500 text-sm mt-1">

                                {errors.patientId.message}

                            </p>

                        }

                    </div>

                    <div>

                        <label className="block mb-2">

                            Password

                        </label>

                        <input

                            type="password"

                            {...register("password", {
                                required: "Password is required"
                            })}

                            className="w-full border rounded-lg p-3"

                        />

                        {

                            errors.password &&

                            <p className="text-red-500 text-sm mt-1">

                                {errors.password.message}

                            </p>

                        }

                    </div>

                    <button

                        type="submit"

                        disabled={isSubmitting}

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3"

                    >

                        {

                            isSubmitting

                                ? "Logging In..."

                                : "Login"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

};

export default PatientLogin;