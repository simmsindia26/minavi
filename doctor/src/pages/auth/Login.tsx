import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";
import useAuthStore from "../../store/authStore";
import type { LoginForm } from "../../types/form";

const Login = () => {

    const navigate = useNavigate();

    const login = useAuthStore((state) => state.login);

    const {

        register,

        handleSubmit,

        formState: { errors, isSubmitting }

    } = useForm<LoginForm>();

    const onSubmit = async (data: LoginForm) => {

        try {

            const res = await api.post("/auth/login", data);
console.log("LOGIN API RESPONSE:", res.data);
console.log("LOGIN TOKEN:", res.data?.data?.token);
            login(
                res.data.data.user,
                res.data.data.token
            );

            console.log(
    "TOKEN AFTER STORE:",
    localStorage.getItem("token")
);

            toast.success("Login Successful");

            navigate("/");

        }

        catch (err: any) {

            toast.error(
                err?.response?.data?.message || "Login Failed"
            );

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-blue-600">

                        Minavi Health Care

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Clinic Management System

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

                    <div>

                        <label className="font-medium">

                            Email

                        </label>

                        <input

                            {...register("email", {
                                required: "Email is required"
                            })}

                            type="email"

                            className="w-full border rounded-lg p-3 mt-2"

                        />

                        <p className="text-red-500 text-sm">

                            {errors.email?.message}

                        </p>

                    </div>

                    <div>

                        <label className="font-medium">

                            Password

                        </label>

                        <input

                            {...register("password", {
                                required: "Password is required"
                            })}

                            type="password"

                            className="w-full border rounded-lg p-3 mt-2"

                        />

                        <p className="text-red-500 text-sm">

                            {errors.password?.message}

                        </p>

                    </div>

                    <button

                        disabled={isSubmitting}

                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"

                    >

                        {

                            isSubmitting

                                ? "Logging in..."

                                : "Login"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

};

export default Login;