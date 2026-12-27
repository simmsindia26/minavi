import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import {
    Plus,
    Search,
    Eye,
    Pencil,
    Calendar,
    UserCheck,
    Trash2
} from "lucide-react";

import api from "../../api/axios";


/* =========================================================
   DOCTOR TYPE
========================================================= */

interface Doctor {

    _id: string;

    doctorId: string;

    firstName: string;

    lastName: string;

    department: string;

    specialization: string;

    experience: number;

    consultationFee: number;

    followUpFee: number;

    consultationStatus: string;

    acceptAppointments: boolean;

    hasLogin: boolean;

}


/* =========================================================
   COMPONENT
========================================================= */

const DoctorList = () => {

    const [
        doctors,
        setDoctors
    ] = useState<Doctor[]>([]);


    const [
        search,
        setSearch
    ] = useState("");


    const [
        loading,
        setLoading
    ] = useState(true);


    /* =====================================================
       LOAD DOCTORS
    ===================================================== */

    useEffect(() => {

        loadDoctors();

    }, []);


    const loadDoctors = async () => {

        try {

            setLoading(true);


            const res =
                await api.get(
                    "/doctors"
                );


            setDoctors(
                res.data.data || []
            );

        }

        catch (error) {

            console.error(
                "Load doctors error:",
                error
            );


            toast.error(
                "Unable to load doctors"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* =====================================================
       SEARCH DOCTOR
    ===================================================== */

    const searchDoctor = async () => {

        try {

            if (
                !search.trim()
            ) {

                loadDoctors();

                return;

            }


            const res =
                await api.get(

                    `/doctors/search?search=${encodeURIComponent(
                        search
                    )}`

                );


            setDoctors(
                res.data.data || []
            );

        }

        catch (error) {

            console.error(
                "Search doctor error:",
                error
            );


            toast.error(
                "Search failed"
            );

        }

    };


    /* =====================================================
       ENABLE LOGIN
    ===================================================== */

    const enableLogin = async (
        id: string
    ) => {

        try {

            const res =
                await api.patch(

                    `/doctors/${id}/enable-login`

                );


            toast.success(
                "Doctor login enabled"
            );


            alert(

                `Doctor Login

Username : ${res.data.data.username}

Password : ${res.data.data.password}`

            );


            loadDoctors();

        }

        catch (error: any) {

            console.error(
                "Enable login error:",
                error
            );


            toast.error(

                error.response?.data?.message ||

                "Unable to enable login"

            );

        }

    };


    /* =====================================================
       DELETE DOCTOR
    ===================================================== */

    const deleteDoctor = async (
        id: string
    ) => {

        if (
            !confirm(
                "Delete Doctor?"
            )
        ) {

            return;

        }


        try {

            await api.delete(
                `/doctors/${id}`
            );


            toast.success(
                "Doctor deleted"
            );


            loadDoctors();

        }

        catch (error: any) {

            console.error(
                "Delete doctor error:",
                error
            );


            toast.error(

                error.response?.data?.message ||

                "Delete failed"

            );

        }

    };


    /* =====================================================
       CLEAR SEARCH
    ===================================================== */

    const clearSearch = () => {

        setSearch("");

        loadDoctors();

    };


    /* =====================================================
       UI
    ===================================================== */

    return (

        <div className="space-y-6">


            {/* =================================================
               HEADER
            ================================================= */}

            <div className="
                flex
                justify-between
                items-center
            ">

                <div>

                    <h1 className="
                        text-3xl
                        font-bold
                    ">

                        Doctors

                    </h1>


                    <p className="
                        text-gray-500
                        mt-1
                    ">

                        Manage doctors and consultation fees

                    </p>

                </div>


                <Link

                    to="/doctors/new"

                    className="
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-5
                        py-3
                        rounded-lg
                        flex
                        items-center
                        gap-2
                    "

                >

                    <Plus
                        size={18}
                    />

                    Add Doctor

                </Link>

            </div>


            {/* =================================================
               SEARCH
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                shadow
                p-5
            ">

                <div className="
                    flex
                    gap-4
                ">


                    {/* SEARCH INPUT */}

                    <div className="
                        relative
                        flex-1
                    ">

                        <Search

                            size={18}

                            className="
                                absolute
                                left-3
                                top-4
                                text-gray-400
                            "

                        />


                        <input

                            value={
                                search
                            }

                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }

                            onKeyDown={(e) => {

                                if (
                                    e.key === "Enter"
                                ) {

                                    searchDoctor();

                                }

                            }}

                            placeholder="
                                Search Doctor
                            "

                            className="
                                border
                                rounded-lg
                                w-full
                                pl-10
                                pr-4
                                py-3
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                            "

                        />

                    </div>


                    {/* SEARCH BUTTON */}

                    <button

                        type="button"

                        onClick={
                            searchDoctor
                        }

                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            px-6
                            rounded-lg
                        "

                    >

                        Search

                    </button>


                    {/* CLEAR BUTTON */}

                    {
                        search && (

                            <button

                                type="button"

                                onClick={
                                    clearSearch
                                }

                                className="
                                    border
                                    border-gray-300
                                    px-5
                                    rounded-lg
                                    text-gray-600
                                    hover:bg-gray-50
                                "

                            >

                                Clear

                            </button>

                        )
                    }

                </div>

            </div>


            {/* =================================================
               DOCTOR TABLE
            ================================================= */}

            <div className="
                bg-white
                rounded-xl
                shadow
                overflow-hidden
            ">

                <div className="overflow-x-auto">

                    <table className="
                        w-full
                        min-w-[950px]
                    ">

                        <thead className="
                            bg-slate-100
                        ">

                            <tr>

                                <th className="
                                    p-4
                                    text-left
                                ">

                                    Doctor ID

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Name

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Department

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Experience

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Fee

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Status

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Login

                                </th>


                                <th className="
                                    text-left
                                ">

                                    Actions

                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {

                                loading ? (

                                    <tr>

                                        <td

                                            colSpan={
                                                8
                                            }

                                            className="
                                                text-center
                                                p-10
                                                text-gray-500
                                            "

                                        >

                                            Loading...

                                        </td>

                                    </tr>

                                ) : doctors.length === 0 ? (

                                    <tr>

                                        <td

                                            colSpan={
                                                8
                                            }

                                            className="
                                                text-center
                                                p-10
                                                text-gray-500
                                            "

                                        >

                                            No doctors found

                                        </td>

                                    </tr>

                                ) : (

                                    doctors.map(
                                        (
                                            doctor
                                        ) => (

                                            <tr

                                                key={
                                                    doctor._id
                                                }

                                                className="
                                                    border-t
                                                    hover:bg-slate-50
                                                "

                                            >


                                                {/* =================
                                                   DOCTOR ID
                                                ================= */}

                                                <td className="
                                                    p-4
                                                ">

                                                    <span className="
                                                        font-medium
                                                    ">

                                                        {
                                                            doctor.doctorId
                                                        }

                                                    </span>

                                                </td>


                                                {/* =================
                                                   NAME
                                                ================= */}

                                                <td>

                                                    <div>

                                                        <h4 className="
                                                            font-semibold
                                                        ">

                                                            Dr.

                                                            {" "}

                                                            {
                                                                doctor.firstName
                                                            }

                                                            {" "}

                                                            {
                                                                doctor.lastName
                                                            }

                                                        </h4>


                                                        <small className="
                                                            text-gray-500
                                                        ">

                                                            {
                                                                doctor.specialization
                                                            }

                                                        </small>

                                                    </div>

                                                </td>


                                                {/* =================
                                                   DEPARTMENT
                                                ================= */}

                                                <td>

                                                    {
                                                        doctor.department
                                                    }

                                                </td>


                                                {/* =================
                                                   EXPERIENCE
                                                ================= */}

                                                <td>

                                                    {
                                                        doctor.experience
                                                    }

                                                    {" "}yrs

                                                </td>


                                                {/* =================
                                                   FEES
                                                ================= */}

                                                <td>

                                                    <div className="
                                                        space-y-1
                                                    ">

                                                        <div className="
                                                            font-semibold
                                                            text-gray-800
                                                        ">

                                                            ₹
                                                            {
                                                                doctor.consultationFee ??
                                                                0
                                                            }

                                                        </div>


                                                        <div className="
                                                            text-xs
                                                            text-gray-500
                                                        ">

                                                            Follow-up:

                                                            {" "}

                                                            ₹
                                                            {
                                                                doctor.followUpFee ??
                                                                0
                                                            }

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* =================
                                                   STATUS
                                                ================= */}

                                                <td>

                                                    <span

                                                        className={`
                                                            px-3
                                                            py-1
                                                            rounded-full
                                                            text-sm

                                                            ${
                                                                doctor.consultationStatus ===
                                                                "AVAILABLE"

                                                                    ? "bg-green-100 text-green-700"

                                                                    : doctor.consultationStatus ===
                                                                      "BUSY"

                                                                    ? "bg-yellow-100 text-yellow-700"

                                                                    : "bg-red-100 text-red-700"
                                                            }
                                                        `}

                                                    >

                                                        {
                                                            doctor.consultationStatus
                                                        }

                                                    </span>

                                                </td>


                                                {/* =================
                                                   LOGIN
                                                ================= */}

                                                <td>

                                                    {

                                                        doctor.hasLogin

                                                            ? (

                                                                <span className="
                                                                    text-green-600
                                                                    font-medium
                                                                ">

                                                                    Enabled

                                                                </span>

                                                            )

                                                            : (

                                                                <button

                                                                    type="button"

                                                                    onClick={() =>
                                                                        enableLogin(
                                                                            doctor._id
                                                                        )
                                                                    }

                                                                    className="
                                                                        text-blue-600
                                                                        hover:text-blue-800
                                                                        font-medium
                                                                    "

                                                                >

                                                                    Enable

                                                                </button>

                                                            )

                                                    }

                                                </td>


                                                {/* =================
                                                   ACTIONS
                                                ================= */}

                                                <td>

                                                    <div className="
                                                        flex
                                                        gap-3
                                                        items-center
                                                    ">


                                                        {/* VIEW */}

                                                        <Link

                                                            to={
                                                                `/doctors/${doctor._id}`
                                                            }

                                                            title="
                                                                View Doctor
                                                            "

                                                            className="
                                                                text-gray-600
                                                                hover:text-blue-600
                                                            "

                                                        >

                                                            <Eye
                                                                size={18}
                                                            />

                                                        </Link>


                                                        {/* EDIT */}

                                                        <Link

                                                            to={
                                                                `/doctors/${doctor._id}/edit`
                                                            }

                                                            title="
                                                                Edit Doctor
                                                            "

                                                            className="
                                                                text-gray-600
                                                                hover:text-blue-600
                                                            "

                                                        >

                                                            <Pencil
                                                                size={18}
                                                            />

                                                        </Link>


                                                        {/* SCHEDULE */}

                                                        <Link

                                                            to={
                                                                `/doctors/${doctor._id}/schedule`
                                                            }

                                                            title="
                                                                Doctor Schedule
                                                            "

                                                            className="
                                                                text-gray-600
                                                                hover:text-blue-600
                                                            "

                                                        >

                                                            <Calendar
                                                                size={18}
                                                            />

                                                        </Link>


                                                        {/* USER / LOGIN */}

                                                        <button

                                                            type="button"

                                                            title="
                                                                Login
                                                            "

                                                            onClick={() => {

                                                                if (
                                                                    !doctor.hasLogin
                                                                ) {

                                                                    enableLogin(
                                                                        doctor._id
                                                                    );

                                                                }

                                                            }}

                                                            className="
                                                                text-gray-600
                                                                hover:text-blue-600
                                                            "

                                                        >

                                                            <UserCheck
                                                                size={18}
                                                            />

                                                        </button>


                                                        {/* DELETE */}

                                                        <button

                                                            type="button"

                                                            title="
                                                                Delete Doctor
                                                            "

                                                            onClick={() =>
                                                                deleteDoctor(
                                                                    doctor._id
                                                                )
                                                            }

                                                            className="
                                                                text-gray-600
                                                                hover:text-red-600
                                                            "

                                                        >

                                                            <Trash2
                                                                size={18}
                                                            />

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        )
                                    )

                                )

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

};


export default DoctorList;