import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";


/* =========================================================
   FORM TYPE
========================================================= */

interface DoctorForm {

    firstName: string;

    lastName: string;

    gender: string;

    dob: string;

    mobile: string;

    email: string;

    department: string;

    specialization: string;

    qualification: string;

    registrationNumber: string;

    experience: number;

    consultationFee: number;

    followUpFee: number;

    biography: string;

    languages: string;

    consultationStatus: string;

    acceptAppointments: boolean;

    enableLogin: boolean;

}


/* =========================================================
   COMPONENT
========================================================= */

const AddDoctor = () => {

    const navigate =
        useNavigate();


    /* =====================================================
       FORM
    ===================================================== */

    const {

        register,

        handleSubmit,

        formState: {

            errors,

            isSubmitting

        }

    } = useForm<DoctorForm>({

        defaultValues: {

            consultationStatus:
                "AVAILABLE",

            acceptAppointments:
                true,

            enableLogin:
                true,

            experience:
                0,

            consultationFee:
                0,

            followUpFee:
                0

        }

    });


    /* =====================================================
       SUBMIT
    ===================================================== */

    const onSubmit = async (
        data: DoctorForm
    ) => {

        try {


            /* ==========================================
               CREATE DOCTOR
            ========================================== */

            const res =
                await api.post(
                    "/doctors",
                    data
                );


            /* ==========================================
               ENABLE LOGIN
            ========================================== */

            if (
                data.enableLogin
            ) {

                const login =
                    await api.patch(

                        `/doctors/${res.data.data._id}/enable-login`

                    );


                alert(

                    `Doctor Login Created

Username : ${login.data.data.username}

Password : ${login.data.data.password}`

                );

            }


            /* ==========================================
               SUCCESS
            ========================================== */

            toast.success(
                "Doctor Created Successfully"
            );


            navigate(
                "/doctors"
            );

        }

        catch (err: any) {

            console.error(
                "Create doctor error:",
                err
            );


            toast.error(

                err.response?.data?.message ||

                "Unable to create doctor"

            );

        }

    };


    /* =====================================================
       UI
    ===================================================== */

    return (

        <div className="
            max-w-6xl
            mx-auto
        ">

            <div className="
                bg-white
                rounded-xl
                shadow
            ">


                {/* =================================================
                   HEADER
                ================================================= */}

                <div className="
                    p-8
                    border-b
                ">

                    <h2 className="
                        text-3xl
                        font-bold
                    ">

                        Add Doctor

                    </h2>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        Add a new doctor to the system

                    </p>

                </div>


                {/* =================================================
                   FORM
                ================================================= */}

                <form

                    onSubmit={
                        handleSubmit(
                            onSubmit
                        )
                    }

                    className="
                        p-8
                        space-y-10
                    "

                >


                    {/* =================================================
                       PERSONAL INFORMATION
                    ================================================= */}

                    <section>

                        <h3 className="
                            font-bold
                            text-xl
                            mb-6
                        ">

                            Personal Information

                        </h3>


                        <div className="
                            grid
                            md:grid-cols-2
                            gap-5
                        ">


                            {/* FIRST NAME */}

                            <div>

                                <input

                                    placeholder="
                                        First Name
                                    "

                                    {...register(
                                        "firstName",
                                        {
                                            required:
                                                "First name is required"
                                        }
                                    )}

                                    className="
                                        border
                                        rounded-lg
                                        p-3
                                        w-full
                                    "

                                />


                                {
                                    errors.firstName && (

                                        <p className="
                                            text-red-500
                                            text-sm
                                            mt-1
                                        ">

                                            {
                                                errors
                                                    .firstName
                                                    .message
                                            }

                                        </p>

                                    )
                                }

                            </div>


                            {/* LAST NAME */}

                            <input

                                placeholder="
                                    Last Name
                                "

                                {...register(
                                    "lastName"
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* GENDER */}

                            <select

                                {...register(
                                    "gender",
                                    {
                                        required:
                                            "Gender is required"
                                    }
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            >

                                <option value="">
                                    Select Gender
                                </option>

                                <option value="Male">
                                    Male
                                </option>

                                <option value="Female">
                                    Female
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>


                            {/* DOB */}

                            <input

                                type="date"

                                {...register(
                                    "dob"
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* MOBILE */}

                            <div>

                                <input

                                    placeholder="
                                        Mobile
                                    "

                                    {...register(
                                        "mobile",
                                        {
                                            required:
                                                "Mobile number is required"
                                        }
                                    )}

                                    className="
                                        border
                                        rounded-lg
                                        p-3
                                        w-full
                                    "

                                />


                                {
                                    errors.mobile && (

                                        <p className="
                                            text-red-500
                                            text-sm
                                            mt-1
                                        ">

                                            {
                                                errors
                                                    .mobile
                                                    .message
                                            }

                                        </p>

                                    )
                                }

                            </div>


                            {/* EMAIL */}

                            <input

                                type="email"

                                placeholder="
                                    Email
                                "

                                {...register(
                                    "email"
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />

                        </div>

                    </section>


                    {/* =================================================
                       PROFESSIONAL INFORMATION
                    ================================================= */}

                    <section>

                        <h3 className="
                            font-bold
                            text-xl
                            mb-6
                        ">

                            Professional Information

                        </h3>


                        <div className="
                            grid
                            md:grid-cols-2
                            gap-5
                        ">


                            {/* DEPARTMENT */}

                            <input

                                placeholder="
                                    Department
                                "

                                {...register(
                                    "department",
                                    {
                                        required:
                                            "Department is required"
                                    }
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* SPECIALIZATION */}

                            <input

                                placeholder="
                                    Specialization
                                "

                                {...register(
                                    "specialization",
                                    {
                                        required:
                                            "Specialization is required"
                                    }
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* QUALIFICATION */}

                            <input

                                placeholder="
                                    Qualification
                                "

                                {...register(
                                    "qualification",
                                    {
                                        required:
                                            "Qualification is required"
                                    }
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* REGISTRATION */}

                            <input

                                placeholder="
                                    Registration Number
                                "

                                {...register(
                                    "registrationNumber",
                                    {
                                        required:
                                            "Registration number is required"
                                    }
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* EXPERIENCE */}

                            <input

                                type="number"

                                min="0"

                                placeholder="
                                    Experience
                                "

                                {...register(
                                    "experience",
                                    {
                                        valueAsNumber:
                                            true,

                                        min: {
                                            value: 0,
                                            message:
                                                "Experience cannot be negative"
                                        }
                                    }
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            />


                            {/* CONSULTATION FEE */}

                            <div>

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    text-gray-700
                                    mb-1
                                ">

                                    Consultation Fee

                                </label>


                                <div className="
                                    relative
                                ">

                                    <span className="
                                        absolute
                                        left-3
                                        top-1/2
                                        -translate-y-1/2
                                        text-gray-500
                                    ">

                                        ₹

                                    </span>


                                    <input

                                        type="number"

                                        min="0"

                                        placeholder="
                                            Consultation Fee
                                        "

                                        {...register(
                                            "consultationFee",
                                            {
                                                valueAsNumber:
                                                    true,

                                                min: {
                                                    value: 0,
                                                    message:
                                                        "Fee cannot be negative"
                                                }
                                            }
                                        )}

                                        className="
                                            border
                                            rounded-lg
                                            p-3
                                            pl-8
                                            w-full
                                        "

                                    />

                                </div>

                            </div>


                            {/* FOLLOW UP FEE */}

                            <div>

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    text-gray-700
                                    mb-1
                                ">

                                    Follow-up Fee

                                </label>


                                <div className="
                                    relative
                                ">

                                    <span className="
                                        absolute
                                        left-3
                                        top-1/2
                                        -translate-y-1/2
                                        text-gray-500
                                    ">

                                        ₹

                                    </span>


                                    <input

                                        type="number"

                                        min="0"

                                        placeholder="
                                            Follow-up Fee
                                        "

                                        {...register(
                                            "followUpFee",
                                            {
                                                valueAsNumber:
                                                    true,

                                                min: {
                                                    value: 0,
                                                    message:
                                                        "Fee cannot be negative"
                                                }
                                            }
                                        )}

                                        className="
                                            border
                                            rounded-lg
                                            p-3
                                            pl-8
                                            w-full
                                        "

                                    />

                                </div>

                            </div>


                            {/* LANGUAGES */}

                            <input

                                placeholder="
                                    Languages
                                "

                                {...register(
                                    "languages"
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                    md:col-span-2
                                "

                            />


                            {/* BIOGRAPHY */}

                            <textarea

                                rows={4}

                                placeholder="
                                    Biography
                                "

                                {...register(
                                    "biography"
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                    md:col-span-2
                                "

                            />

                        </div>

                    </section>


                    {/* =================================================
                       CONSULTATION SETTINGS
                    ================================================= */}

                    <section>

                        <h3 className="
                            font-bold
                            text-xl
                            mb-6
                        ">

                            Consultation Settings

                        </h3>


                        <div className="
                            grid
                            md:grid-cols-2
                            gap-5
                        ">


                            {/* STATUS */}

                            <select

                                {...register(
                                    "consultationStatus"
                                )}

                                className="
                                    border
                                    rounded-lg
                                    p-3
                                    w-full
                                "

                            >

                                <option value="AVAILABLE">
                                    Available
                                </option>

                                <option value="BUSY">
                                    Busy
                                </option>

                                <option value="OFFLINE">
                                    Offline
                                </option>

                                <option value="ON_LEAVE">
                                    On Leave
                                </option>

                            </select>


                            {/* ACCEPT APPOINTMENTS */}

                            <label className="
                                flex
                                items-center
                                gap-3
                                border
                                rounded-lg
                                p-3
                            ">

                                <input

                                    type="checkbox"

                                    {...register(
                                        "acceptAppointments"
                                    )}

                                />

                                <span>

                                    Accept Appointments

                                </span>

                            </label>


                            {/* ENABLE LOGIN */}

                            <label className="
                                flex
                                items-center
                                gap-3
                                border
                                rounded-lg
                                p-3
                            ">

                                <input

                                    type="checkbox"

                                    {...register(
                                        "enableLogin"
                                    )}

                                />

                                <span>

                                    Enable Login

                                </span>

                            </label>

                        </div>

                    </section>


                    {/* =================================================
                       SUBMIT
                    ================================================= */}

                    <div className="
                        flex
                        justify-end
                        gap-3
                    ">

                        <button

                            type="button"

                            onClick={() =>
                                navigate(
                                    "/doctors"
                                )
                            }

                            className="
                                border
                                border-gray-300
                                text-gray-700
                                px-8
                                py-3
                                rounded-lg
                                hover:bg-gray-50
                            "

                        >

                            Cancel

                        </button>


                        <button

                            type="submit"

                            disabled={
                                isSubmitting
                            }

                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                disabled:bg-blue-300
                                text-white
                                px-8
                                py-3
                                rounded-lg
                                font-medium
                            "

                        >

                            {

                                isSubmitting

                                    ? "Saving..."

                                    : "Create Doctor"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};


export default AddDoctor;