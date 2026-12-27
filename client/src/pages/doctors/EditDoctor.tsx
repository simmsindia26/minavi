import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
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

}


/* =========================================================
   COMPONENT
========================================================= */

const EditDoctor = () => {

    const {
        id
    } = useParams();


    const navigate =
        useNavigate();


    const [
        loading,
        setLoading
    ] = useState(true);


    const {
        register,
        handleSubmit,
        reset,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm<DoctorForm>({
        defaultValues: {
            firstName: "",
            lastName: "",
            gender: "",
            dob: "",
            mobile: "",
            email: "",
            department: "",
            specialization: "",
            qualification: "",
            registrationNumber: "",
            experience: 0,
            consultationFee: 0,
            followUpFee: 0,
            biography: "",
            languages: "",
            consultationStatus: "AVAILABLE",
            acceptAppointments: true
        }
    });


    /* =========================================================
       LOAD DOCTOR
    ========================================================= */

    useEffect(() => {

        if (!id) {

            toast.error(
                "Doctor ID missing"
            );

            navigate(
                "/doctors"
            );

            return;

        }

        loadDoctor();

    }, [id]);


    const loadDoctor = async () => {

        try {

            setLoading(true);


            const res =
                await api.get(
                    `/doctors/${id}`
                );


            const doctor =
                res.data.data;


            if (!doctor) {

                throw new Error(
                    "Doctor not found"
                );

            }


            /* ======================================
               Format DOB
            ====================================== */

            let dob = "";

            if (doctor.dob) {

                dob =
                    new Date(
                        doctor.dob
                    )
                        .toISOString()
                        .split("T")[0];

            }


            /* ======================================
               Languages

               Backend may return:
               ["English", "Hindi"]

               or a string.
            ====================================== */

            let languages = "";

            if (
                Array.isArray(
                    doctor.languages
                )
            ) {

                languages =
                    doctor.languages.join(
                        ", "
                    );

            } else {

                languages =
                    doctor.languages || "";

            }


            /* ======================================
               RESET FORM
            ====================================== */

            reset({

                firstName:
                    doctor.firstName || "",

                lastName:
                    doctor.lastName || "",

                gender:
                    doctor.gender || "",

                dob,

                mobile:
                    doctor.mobile || "",

                email:
                    doctor.email || "",

                department:
                    doctor.department || "",

                specialization:
                    doctor.specialization || "",

                qualification:
                    doctor.qualification || "",

                registrationNumber:
                    doctor.registrationNumber || "",

                experience:
                    doctor.experience ?? 0,

                consultationFee:
                    doctor.consultationFee ?? 0,

                followUpFee:
                    doctor.followUpFee ?? 0,

                biography:
                    doctor.biography || "",

                languages,

                consultationStatus:
                    doctor.consultationStatus ||
                    "AVAILABLE",

                acceptAppointments:
                    doctor.acceptAppointments ??
                    true

            });

        }

        catch (error: any) {

            console.error(
                "Load doctor error:",
                error
            );


            toast.error(

                error?.response?.data?.message ||

                "Unable to load doctor"

            );


            navigate(
                "/doctors"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =========================================================
       SUBMIT
    ========================================================= */

    const onSubmit = async (
        data: DoctorForm
    ) => {

        try {


            /* ======================================
               Convert languages
            ====================================== */

            const languages =
                data.languages
                    ? data.languages
                        .split(",")
                        .map(
                            item =>
                                item.trim()
                        )
                        .filter(Boolean)
                    : [];


            const payload = {

                ...data,

                languages

            };


            /* ======================================
               UPDATE DOCTOR
            ====================================== */

            await api.put(

                `/doctors/${id}`,

                payload

            );


            toast.success(
                "Doctor updated successfully"
            );


            navigate(
                "/doctors"
            );

        }

        catch (error: any) {

            console.error(
                "Update doctor error:",
                error
            );


            toast.error(

                error?.response?.data?.message ||

                "Unable to update doctor"

            );

        }

    };


    /* =========================================================
       LOADING
    ========================================================= */

    if (loading) {

        return (

            <div className="
                min-h-[400px]
                flex
                items-center
                justify-center
            ">

                <div className="text-center">

                    <div className="
                        w-10
                        h-10
                        border-4
                        border-gray-200
                        border-t-blue-600
                        rounded-full
                        animate-spin
                        mx-auto
                    " />

                    <p className="
                        mt-4
                        text-gray-500
                    ">

                        Loading doctor...

                    </p>

                </div>

            </div>

        );

    }


    /* =========================================================
       UI
    ========================================================= */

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

                        Edit Doctor

                    </h2>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        Update doctor information and consultation fees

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

                                    placeholder="First Name"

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

                                placeholder="Last Name"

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

                                    placeholder="Mobile"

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

                                placeholder="Email"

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

                            <div>

                                <input

                                    placeholder="Department"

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

                            </div>


                            {/* SPECIALIZATION */}

                            <div>

                                <input

                                    placeholder="Specialization"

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

                            </div>


                            {/* QUALIFICATION */}

                            <div>

                                <input

                                    placeholder="Qualification"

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

                            </div>


                            {/* REGISTRATION */}

                            <div>

                                <input

                                    placeholder="Registration Number"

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

                            </div>


                            {/* EXPERIENCE */}

                            <div>

                                <input

                                    type="number"

                                    min="0"

                                    placeholder="Experience"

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

                            </div>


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


                            {/* FOLLOW-UP FEE */}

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

                            <div className="
                                md:col-span-2
                            ">

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    text-gray-700
                                    mb-1
                                ">

                                    Languages

                                </label>


                                <input

                                    placeholder="
                                        English, Hindi, Odia
                                    "

                                    {...register(
                                        "languages"
                                    )}

                                    className="
                                        border
                                        rounded-lg
                                        p-3
                                        w-full
                                    "

                                />


                                <p className="
                                    text-xs
                                    text-gray-400
                                    mt-1
                                ">

                                    Separate languages with commas.

                                </p>

                            </div>


                            {/* BIOGRAPHY */}

                            <div className="
                                md:col-span-2
                            ">

                                <label className="
                                    block
                                    text-sm
                                    font-medium
                                    text-gray-700
                                    mb-1
                                ">

                                    Biography

                                </label>


                                <textarea

                                    rows={5}

                                    placeholder="
                                        Doctor biography
                                    "

                                    {...register(
                                        "biography"
                                    )}

                                    className="
                                        border
                                        rounded-lg
                                        p-3
                                        w-full
                                    "

                                />

                            </div>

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
                                cursor-pointer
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

                        </div>

                    </section>


                    {/* =================================================
                       ACTIONS
                    ================================================= */}

                    <div className="
                        flex
                        justify-end
                        gap-3
                        pt-4
                        border-t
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
                                    ? "Updating..."
                                    : "Update Doctor"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

};


export default EditDoctor;