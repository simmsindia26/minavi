import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";

interface ChangePasswordForm {

    oldPassword: string;

    newPassword: string;

    confirmPassword: string;

}

const ChangePassword = () => {

    const navigate = useNavigate();

    const {

        register,

        handleSubmit,

        watch,

        reset,

        formState: {
            errors,
            isSubmitting
        }

    } = useForm<ChangePasswordForm>();

    const newPassword = watch("newPassword");

    const onSubmit = async (
        data: ChangePasswordForm
    ) => {

        try {

            await api.patch(
                "/patient-auth/change-password",
                {

                    oldPassword: data.oldPassword,

                    newPassword: data.newPassword

                }
            );

            toast.success(
                "Password Changed Successfully"
            );

            navigate(
                "/patient/dashboard"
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

            <div className="bg-white rounded-2xl shadow p-8">

                <h1 className="text-3xl font-bold">

                    Change Password

                </h1>

                <p className="text-gray-500 mt-2">

                    Update your account password.

                </p>

                <form

                    onSubmit={handleSubmit(onSubmit)}

                    className="space-y-6 mt-8"

                >

                    <div>

                        <label>

                            Current Password

                        </label>

                        <input

                            type="password"

                            className="w-full border rounded-lg p-3 mt-2"

                            {...register(
                                "oldPassword",
                                {
                                    required: "Current password is required"
                                }
                            )}

                        />

                        {

                            errors.oldPassword &&

                            <p className="text-red-500 text-sm mt-1">

                                {errors.oldPassword.message}

                            </p>

                        }

                    </div>

                    <div>

                        <label>

                            New Password

                        </label>

                        <input

                            type="password"

                            className="w-full border rounded-lg p-3 mt-2"

                            {...register(
                                "newPassword",
                                {

                                    required: "New password is required",

                                    minLength: {

                                        value: 6,

                                        message: "Minimum 6 characters"

                                    }

                                }
                            )}

                        />

                        {

                            errors.newPassword &&

                            <p className="text-red-500 text-sm mt-1">

                                {errors.newPassword.message}

                            </p>

                        }

                    </div>

                    <div>

                        <label>

                            Confirm Password

                        </label>

                        <input

                            type="password"

                            className="w-full border rounded-lg p-3 mt-2"

                            {...register(
                                "confirmPassword",
                                {

                                    required: "Confirm your password",

                                    validate: value =>

                                        value === newPassword ||

                                        "Passwords do not match"

                                }
                            )}

                        />

                        {

                            errors.confirmPassword &&

                            <p className="text-red-500 text-sm mt-1">

                                {errors.confirmPassword.message}

                            </p>

                        }

                    </div>

                    <div className="flex gap-4">

                        <button

                            type="submit"

                            disabled={isSubmitting}

                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"

                        >

                            {

                                isSubmitting

                                    ? "Saving..."

                                    : "Change Password"

                            }

                        </button>

                        <button

                            type="button"

                            onClick={() => reset()}

                            className="border px-8 py-3 rounded-lg"

                        >

                            Reset

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};

export default ChangePassword;