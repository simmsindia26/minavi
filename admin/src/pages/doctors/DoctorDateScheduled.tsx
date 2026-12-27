import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Clock,
    Save,
    XCircle
} from "lucide-react";

import api from "../../api/axios";

interface Session {

    startTime: string;

    endTime: string;

}

interface DateSchedule {

    date: string;

    isWorking: boolean;

    sessions: Session[];

    slotDuration: number;

    maxPatients: number;

    reason: string;

}

const defaultSchedule = (
    date: string
): DateSchedule => ({

    date,

    isWorking: true,

    sessions: [

        {
            startTime: "09:00",
            endTime: "13:00"
        },

        {
            startTime: "15:00",
            endTime: "19:00"
        }

    ],

    slotDuration: 15,

    maxPatients: 40,

    reason: ""

});


const DoctorDateScheduled = () => {

    const navigate = useNavigate();

    const [doctorId, setDoctorId] =
        useState<string>("");

    const [selectedDate, setSelectedDate] =
        useState("");

    const [schedule, setSchedule] =
        useState<DateSchedule | null>(null);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);


    /* ==========================================
       Get Logged In Doctor
    ========================================== */

    useEffect(() => {

        loadDoctor();

    }, []);


    const loadDoctor = async () => {

        try {

            const res =
                await api.get(
                    "/doctor/profile"
                );

            const doctor =
                res.data?.data;

            if (!doctor?._id) {

                toast.error(
                    "Doctor profile not found"
                );

                return;

            }

            setDoctorId(
                doctor._id
            );

            /*
             * Default to today
             */

            const today =
                new Date()
                    .toISOString()
                    .split("T")[0];

            setSelectedDate(today);

        }

        catch (error: any) {

            console.error(
                error
            );

            toast.error(
                error.response?.data?.message ||
                "Unable to load doctor profile"
            );

        }

        finally {

            setLoading(false);

        }

    };


    /* ==========================================
       Load Date Schedule
    ========================================== */

    useEffect(() => {

        if (
            doctorId &&
            selectedDate
        ) {

            loadSchedule();

        }

    }, [
        doctorId,
        selectedDate
    ]);


    const loadSchedule = async () => {

        try {

            setSchedule(null);

            const res =
                await api.get(

                    `/doctor-date-schedules/${doctorId}/date?date=${selectedDate}`

                );

            const data =
                res.data?.data;

            if (data) {

                setSchedule({

                    date:
                        selectedDate,

                    isWorking:
                        data.isWorking,

                    sessions:
                        data.sessions || [],

                    slotDuration:
                        data.slotDuration || 15,

                    maxPatients:
                        data.maxPatients || 40,

                    reason:
                        data.reason || ""

                });

            }

            else {

                setSchedule(
                    defaultSchedule(
                        selectedDate
                    )
                );

            }

        }

        catch (error: any) {

            /*
             * If there is no schedule,
             * allow the doctor to create one.
             */

            if (
                error.response?.status === 404
            ) {

                setSchedule(
                    defaultSchedule(
                        selectedDate
                    )
                );

            }

            else {

                console.error(
                    error
                );

                toast.error(
                    error.response?.data?.message ||
                    "Unable to load date schedule"
                );

                setSchedule(
                    defaultSchedule(
                        selectedDate
                    )
                );

            }

        }

    };


    /* ==========================================
       Change Date
    ========================================== */

    const changeDate = (
        amount: number
    ) => {

        const current =
            new Date(
                `${selectedDate}T00:00:00`
            );

        current.setDate(
            current.getDate() + amount
        );

        setSelectedDate(

            current
                .toISOString()
                .split("T")[0]

        );

    };


    /* ==========================================
       Update Schedule
    ========================================== */

    const updateSchedule = (
        field: keyof DateSchedule,
        value: any
    ) => {

        if (!schedule) {
            return;
        }

        setSchedule({

            ...schedule,

            [field]: value

        });

    };


    /* ==========================================
       Update Session
    ========================================== */

    const updateSession = (

        index: number,

        field:
            | "startTime"
            | "endTime",

        value: string

    ) => {

        if (!schedule) {
            return;
        }

        const sessions =
            [...schedule.sessions];

        sessions[index] = {

            ...sessions[index],

            [field]: value

        };

        setSchedule({

            ...schedule,

            sessions

        });

    };


    /* ==========================================
       Add Session
    ========================================== */

    const addSession = () => {

        if (!schedule) {
            return;
        }

        setSchedule({

            ...schedule,

            sessions: [

                ...schedule.sessions,

                {

                    startTime: "15:00",

                    endTime: "18:00"

                }

            ]

        });

    };


    /* ==========================================
       Remove Session
    ========================================== */

    const removeSession = (
        index: number
    ) => {

        if (!schedule) {
            return;
        }

        setSchedule({

            ...schedule,

            sessions:
                schedule.sessions.filter(
                    (_, i) =>
                        i !== index
                )

        });

    };


    /* ==========================================
       Save Schedule
    ========================================== */

    const saveSchedule = async () => {

        if (
            !doctorId ||
            !schedule
        ) {

            return;

        }


        if (
            schedule.isWorking &&
            schedule.sessions.length === 0
        ) {

            toast.error(
                "Add at least one session"
            );

            return;

        }


        for (
            const session
            of schedule.sessions
        ) {

            if (
                session.startTime >=
                session.endTime
            ) {

                toast.error(
                    "Session end time must be after start time"
                );

                return;

            }

        }


        try {

            setSaving(true);

            await api.put(

                `/doctor-date-schedules/${doctorId}/date`,

                {

                    date:
                        selectedDate,

                    isWorking:
                        schedule.isWorking,

                    sessions:
                        schedule.isWorking
                            ? schedule.sessions
                            : [],

                    slotDuration:
                        schedule.slotDuration,

                    maxPatients:
                        schedule.maxPatients,

                    reason:
                        schedule.reason

                }

            );

            toast.success(
                "Date schedule saved successfully"
            );

        }

        catch (error: any) {

            console.error(
                error
            );

            toast.error(

                error.response?.data?.message ||

                "Unable to save date schedule"

            );

        }

        finally {

            setSaving(false);

        }

    };


    /* ==========================================
       Loading
    ========================================== */

    if (loading) {

        return (

            <div className="max-w-6xl mx-auto p-8">

                <div className="bg-white rounded-2xl shadow p-8">

                    Loading schedule...

                </div>

            </div>

        );

    }


    return (

        <div className="max-w-6xl mx-auto space-y-6">

            {/* =================================
                Header
            ================================= */}

            <div className="bg-white rounded-2xl shadow p-6">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>

                        <div className="flex items-center gap-3">

                            <CalendarDays
                                className="text-blue-600"
                                size={30}
                            />

                            <h1 className="text-3xl font-bold">

                                Date Schedule

                            </h1>

                        </div>

                        <p className="text-gray-500 mt-2">

                            Manage your appointment availability for
                            individual dates.

                        </p>

                    </div>


                    <button

                        type="button"

                        onClick={() =>
                            navigate(
                                "/doctor/schedule"
                            )
                        }

                        className="border border-gray-300 px-5 py-3 rounded-lg hover:bg-gray-50"

                    >

                        ← Weekly Schedule

                    </button>

                </div>

            </div>


            {/* =================================
                Date Selector
            ================================= */}

            <div className="bg-white rounded-2xl shadow p-6">

                <div className="flex flex-col md:flex-row md:items-end gap-4">

                    <div className="flex-1">

                        <label className="block font-medium mb-2">

                            Select Date

                        </label>

                        <input

                            type="date"

                            value={selectedDate}

                            min={
                                new Date()
                                    .toISOString()
                                    .split("T")[0]
                            }

                            onChange={e =>
                                setSelectedDate(
                                    e.target.value
                                )
                            }

                            className="w-full border rounded-xl p-3"

                        />

                    </div>


                    <button

                        type="button"

                        onClick={() =>
                            changeDate(-1)
                        }

                        className="border rounded-xl p-3 hover:bg-gray-50"

                    >

                        <ChevronLeft />

                    </button>


                    <button

                        type="button"

                        onClick={() =>
                            changeDate(1)
                        }

                        className="border rounded-xl p-3 hover:bg-gray-50"

                    >

                        <ChevronRight />

                    </button>

                </div>

            </div>


            {/* =================================
                Schedule
            ================================= */}

            {schedule && (

                <>

                    {/* Availability */}

                    <div className="bg-white rounded-2xl shadow p-6">

                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                            <div>

                                <h2 className="text-xl font-bold">

                                    Availability

                                </h2>

                                <p className="text-gray-500 mt-1">

                                    {new Date(
                                        `${selectedDate}T00:00:00`
                                    ).toLocaleDateString(
                                        "en-IN",
                                        {
                                            weekday: "long",
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric"
                                        }
                                    )}

                                </p>

                            </div>


                            <label className="flex items-center gap-3 cursor-pointer">

                                <input

                                    type="checkbox"

                                    checked={
                                        schedule.isWorking
                                    }

                                    onChange={e =>
                                        updateSchedule(
                                            "isWorking",
                                            e.target.checked
                                        )
                                    }

                                    className="w-5 h-5"

                                />

                                <span className="font-semibold">

                                    Available for Appointments

                                </span>

                            </label>

                        </div>


                        {!schedule.isWorking && (

                            <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-5">

                                <div className="flex items-start gap-3">

                                    <XCircle
                                        className="text-red-600 mt-0.5"
                                        size={22}
                                    />

                                    <div className="flex-1">

                                        <h3 className="font-semibold text-red-700">

                                            Doctor Unavailable

                                        </h3>

                                        <p className="text-sm text-red-600 mt-1">

                                            Patients will not be able to
                                            book appointments on this date.

                                        </p>

                                        <input

                                            value={
                                                schedule.reason
                                            }

                                            onChange={e =>
                                                updateSchedule(
                                                    "reason",
                                                    e.target.value
                                                )
                                            }

                                            placeholder="Reason e.g. Leave, Holiday, Personal Work"

                                            className="w-full border border-red-200 rounded-lg p-3 mt-4"

                                        />

                                    </div>

                                </div>

                            </div>

                        )}

                    </div>


                    {/* Sessions */}

                    {schedule.isWorking && (

                        <div className="bg-white rounded-2xl shadow p-6">

                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                <div>

                                    <h2 className="text-xl font-bold">

                                        Consultation Sessions

                                    </h2>

                                    <p className="text-gray-500 text-sm mt-1">

                                        Define the times patients can
                                        book appointments.

                                    </p>

                                </div>


                                <button

                                    type="button"

                                    onClick={addSession}

                                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700"

                                >

                                    + Add Session

                                </button>

                            </div>


                            <div className="space-y-4 mt-6">

                                {schedule.sessions.map(

                                    (
                                        session,
                                        index
                                    ) => (

                                        <div

                                            key={index}

                                            className="border rounded-xl p-5"

                                        >

                                            <div className="flex items-center justify-between mb-4">

                                                <div className="flex items-center gap-2">

                                                    <Clock
                                                        size={18}
                                                        className="text-blue-600"
                                                    />

                                                    <h3 className="font-semibold">

                                                        Session {index + 1}

                                                    </h3>

                                                </div>


                                                {schedule.sessions.length > 1 && (

                                                    <button

                                                        type="button"

                                                        onClick={() =>
                                                            removeSession(
                                                                index
                                                            )
                                                        }

                                                        className="text-red-600 text-sm"

                                                    >

                                                        Remove

                                                    </button>

                                                )}

                                            </div>


                                            <div className="grid md:grid-cols-2 gap-5">

                                                <div>

                                                    <label className="block text-sm font-medium">

                                                        Start Time

                                                    </label>

                                                    <input

                                                        type="time"

                                                        value={
                                                            session.startTime
                                                        }

                                                        onChange={e =>
                                                            updateSession(

                                                                index,

                                                                "startTime",

                                                                e.target.value

                                                            )
                                                        }

                                                        className="w-full border rounded-lg p-3 mt-2"

                                                    />

                                                </div>


                                                <div>

                                                    <label className="block text-sm font-medium">

                                                        End Time

                                                    </label>

                                                    <input

                                                        type="time"

                                                        value={
                                                            session.endTime
                                                        }

                                                        onChange={e =>
                                                            updateSession(

                                                                index,

                                                                "endTime",

                                                                e.target.value

                                                            )
                                                        }

                                                        className="w-full border rounded-lg p-3 mt-2"

                                                    />

                                                </div>

                                            </div>

                                        </div>

                                    )

                                )}

                            </div>

                        </div>

                    )}


                    {/* Appointment Settings */}

                    {schedule.isWorking && (

                        <div className="bg-white rounded-2xl shadow p-6">

                            <h2 className="text-xl font-bold">

                                Appointment Settings

                            </h2>


                            <div className="grid md:grid-cols-2 gap-5 mt-5">

                                <div>

                                    <label className="block text-sm font-medium">

                                        Slot Duration

                                    </label>

                                    <select

                                        value={
                                            schedule.slotDuration
                                        }

                                        onChange={e =>
                                            updateSchedule(

                                                "slotDuration",

                                                Number(
                                                    e.target.value
                                                )

                                            )
                                        }

                                        className="w-full border rounded-lg p-3 mt-2"

                                    >

                                        <option value={10}>
                                            10 Minutes
                                        </option>

                                        <option value={15}>
                                            15 Minutes
                                        </option>

                                        <option value={20}>
                                            20 Minutes
                                        </option>

                                        <option value={30}>
                                            30 Minutes
                                        </option>

                                        <option value={45}>
                                            45 Minutes
                                        </option>

                                        <option value={60}>
                                            60 Minutes
                                        </option>

                                    </select>

                                </div>


                                <div>

                                    <label className="block text-sm font-medium">

                                        Maximum Patients

                                    </label>

                                    <input

                                        type="number"

                                        min={1}

                                        value={
                                            schedule.maxPatients
                                        }

                                        onChange={e =>
                                            updateSchedule(

                                                "maxPatients",

                                                Number(
                                                    e.target.value
                                                )

                                            )
                                        }

                                        className="w-full border rounded-lg p-3 mt-2"

                                    />

                                </div>

                            </div>

                        </div>

                    )}


                    {/* Save */}

                    <div className="flex justify-end">

                        <button

                            type="button"

                            onClick={saveSchedule}

                            disabled={saving}

                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-8 py-3 rounded-xl font-semibold"

                        >

                            <Save size={18} />

                            {saving
                                ? "Saving..."
                                : "Save Date Schedule"}

                        </button>

                    </div>

                </>

            )}

        </div>

    );

};

export default DoctorDateScheduled;