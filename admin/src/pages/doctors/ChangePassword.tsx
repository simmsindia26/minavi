import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";

interface FormData {

    currentPassword: string;

    password: string;

    confirmPassword: string;

}

const ChangePassword = () => {

    const navigate = useNavigate();

    const {

        register,

        handleSubmit,

        watch,

        formState: {

            isSubmitting

        }

    } = useForm<FormData>();

    const onSubmit = async (

        data: FormData

    ) => {

        if (

            data.password !==

            data.confirmPassword

        ) {

            return toast.error(

                "Passwords do not match"

            );

        }

        try {

            await api.patch(

                "/doctor-auth/change-password",

                {

                    currentPassword:

                        data.currentPassword,

                    password:

                        data.password

                }

            );

            toast.success(

                "Password Updated"

            );

            navigate(

                "/doctor/dashboard"

            );

        }

        catch (err: any) {

            toast.error(

                err.response?.data?.message ||

                "Unable to change password"

            );

        }

    };

    return (

        <div className="max-w-xl mx-auto">

            <div className="bg-white rounded-xl shadow p-8">

                <h2 className="text-3xl font-bold mb-8">

                    Change Password

                </h2>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="space-y-5"

                >

                    <div>

                        <label>

                            Current Password

                        </label>

                        <input

                            type="password"

                            {

                                ...register(

                                    "currentPassword",

                                    {

                                        required: true

                                    }

                                )

                            }

                            className="w-full border rounded-lg p-3 mt-2"

                        />

                    </div>

                    <div>

                        <label>

                            New Password

                        </label>

                        <input

                            type="password"

                            {

                                ...register(

                                    "password",

                                    {

                                        required: true,

                                        minLength: 6

                                    }

                                )

                            }

                            className="w-full border rounded-lg p-3 mt-2"

                        />

                    </div>

                    <div>

                        <label>

                            Confirm Password

                        </label>

                        <input

                            type="password"

                            {

                                ...register(

                                    "confirmPassword",

                                    {

                                        required: true,

                                        validate: value =>

                                            value === watch("password")

                                    }

                                )

                            }

                            className="w-full border rounded-lg p-3 mt-2"

                        />

                    </div>

                    <button

                        disabled={isSubmitting}

                        className="w-full bg-blue-600 text-white py-3 rounded-lg"

                    >

                        {

                            isSubmitting

                                ?

                                "Updating..."

                                :

                                "Update Password"

                        }

                    </button>

                </form>

            </div>

        </div>

    );

};

export default ChangePassword;