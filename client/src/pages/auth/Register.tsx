import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";

interface RegisterForm {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    role: "ADMIN" | "DOCTOR" | "RECEPTIONIST";
    specialization?: string;
}

const Register = () => {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting }
    } = useForm<RegisterForm>();

    const onSubmit = async (data: RegisterForm) => {

        if (data.password !== data.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        try {

            const payload = {
                name: data.name,
                email: data.email,
                phone: data.phone,
                password: data.password,
                role: data.role,
                specialization:
                    data.role === "DOCTOR"
                        ? data.specialization
                        : undefined
            };

            await api.post("/auth/register", payload);

            toast.success("Registration Successful");

            navigate("/login");

        } catch (err: any) {

            toast.error(
                err.response?.data?.message ||
                "Registration Failed"
            );

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-5">

            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-blue-600">

                        Minavi Health Care

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Staff Registration

                    </p>

                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

                    <div className="grid grid-cols-2 gap-5">

                        <div>

                            <label>Name</label>

                            <input

                                {...register("name", {
                                    required: "Name is required"
                                })}

                                className="border rounded-lg p-3 w-full"

                            />

                            <small className="text-red-500">

                                {errors.name?.message}

                            </small>

                        </div>

                        <div>

                            <label>Email</label>

                            <input

                                type="email"

                                {...register("email", {
                                    required: "Email is required"
                                })}

                                className="border rounded-lg p-3 w-full"

                            />

                            <small className="text-red-500">

                                {errors.email?.message}

                            </small>

                        </div>

                        <div>

                            <label>Phone</label>

                            <input

                                {...register("phone")}

                                className="border rounded-lg p-3 w-full"

                            />

                        </div>

                        <div>

                            <label>Role</label>

                            <select

                                {...register("role")}

                                className="border rounded-lg p-3 w-full"

                            >

                                <option value="ADMIN">

                                    ADMIN

                                </option>

                                <option value="DOCTOR">

                                    DOCTOR

                                </option>

                                <option value="RECEPTIONIST">

                                    RECEPTIONIST

                                </option>

                            </select>

                        </div>

                        {

                            watch("role") === "DOCTOR" && (

                                <div className="col-span-2">

                                    <label>

                                        Specialization

                                    </label>

                                    <input

                                        {...register("specialization")}

                                        className="border rounded-lg p-3 w-full"

                                    />

                                </div>

                            )

                        }

                        <div>

                            <label>Password</label>

                            <input

                                type="password"

                                {...register("password", {
                                    required: true,
                                    minLength: 6
                                })}

                                className="border rounded-lg p-3 w-full"

                            />

                        </div>

                        <div>

                            <label>

                                Confirm Password

                            </label>

                            <input

                                type="password"

                                {...register("confirmPassword", {
                                    required: true
                                })}

                                className="border rounded-lg p-3 w-full"

                            />

                        </div>

                    </div>

                    <button

                        disabled={isSubmitting}

                        className="w-full bg-blue-600 text-white py-3 rounded-lg"

                    >

                        {

                            isSubmitting

                                ? "Registering..."

                                : "Register"

                        }

                    </button>

                    <div className="text-center">

                        Already have an account?

                        <Link

                            to="/login"

                            className="text-blue-600 ml-2"

                        >

                            Login

                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default Register;