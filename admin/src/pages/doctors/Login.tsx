import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";

import useDoctorAuthStore from "../../store/doctorAuthStore";

interface LoginForm {

    doctorId: string;

    password: string;

}

const DoctorLogin = () => {

    const navigate = useNavigate();

    const login = useDoctorAuthStore(

        state => state.login

    );

    const {

        register,

        handleSubmit,

        formState: {

            isSubmitting

        }

    } = useForm<LoginForm>();

    const onSubmit = async (

        data: LoginForm

    ) => {

        try {

            const res = await api.post(

                "/doctor-auth/login",

                data

            );

            login(

                res.data.data.doctor,

                res.data.data.token

            );

            toast.success(

                "Login Successful"

            );

            if (

                res.data.data.mustChangePassword

            ) {

                navigate(

                    "/doctor/change-password"

                );

                return;

            }

            navigate(

                "/doctor/dashboard"

            );

        }

        catch (err: any) {

            toast.error(

                err.response?.data?.message ||

                "Login Failed"

            );

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">

                <h2 className="text-3xl font-bold text-center">

                    Doctor Login

                </h2>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="space-y-5 mt-8"

                >

                    <input

                        placeholder="Doctor ID"

                        {

                            ...register(

                                "doctorId",

                                {

                                    required: true

                                }

                            )

                        }

                        className="w-full border rounded-lg p-3"

                    />

                    <input

                        type="password"

                        placeholder="Password"

                        {

                            ...register(

                                "password",

                                {

                                    required: true

                                }

                            )

                        }

                        className="w-full border rounded-lg p-3"

                    />

                    <button

                        disabled={isSubmitting}

                        className="w-full bg-blue-600 text-white py-3 rounded-lg"

                    >

                        {

                            isSubmitting

                                ?

                                "Logging..."

                                :

                                "Login"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

};

export default DoctorLogin;