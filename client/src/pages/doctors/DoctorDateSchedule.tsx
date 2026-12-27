import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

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

    reason?: string;

}

const DoctorDateSchedule = () => {

    const { id } = useParams();

    const [date, setDate] =
        useState("");

    const [schedule, setSchedule] =
        useState<DateSchedule>({

            date: "",

            isWorking: true,

            sessions: [

                {
                    startTime: "09:00",

                    endTime: "13:00"
                }

            ],

            slotDuration: 15,

            maxPatients: 40,

            reason: ""

        });

    const [loading, setLoading] =
        useState(false);


    /* ==========================================
       Load Existing Date Schedule
    ========================================== */

    useEffect(() => {

        if (!id || !date) {

            return;

        }

        loadSchedule();

    }, [id, date]);


    const loadSchedule = async () => {

        try {

            const res =
                await api.get(

                    `/doctor-date-schedules/${id}/date?date=${date}`

                );

            if (res.data.data) {

                const data =
                    res.data.data;

                setSchedule({

                    date,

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

            } else {

                setSchedule({

                    date,

                    isWorking: true,

                    sessions: [

                        {
                            startTime: "09:00",

                            endTime: "13:00"
                        }

                    ],

                    slotDuration: 15,

                    maxPatients: 40,

                    reason: ""

                });

            }

        }

        catch (error) {

            console.error(error);

            toast.error(
                "Unable to load schedule"
            );

        }

    };


    /* ==========================================
       Add Session
    ========================================== */

    const addSession = () => {

        setSchedule(
            previous => ({

                ...previous,

                sessions: [

                    ...previous.sessions,

                    {

                        startTime: "15:00",

                        endTime: "18:00"

                    }

                ]

            })
        );

    };


    /* ==========================================
       Remove Session
    ========================================== */

    const removeSession = (
        index: number
    ) => {

        setSchedule(
            previous => ({

                ...previous,

                sessions:
                    previous.sessions.filter(
                        (_, i) =>
                            i !== index
                    )

            })
        );

    };


    /* ==========================================
       Update Session
    ========================================== */

    const updateSession = (

        index: number,

        field:
            "startTime" |
            "endTime",

        value: string

    ) => {

        setSchedule(
            previous => ({

                ...previous,

                sessions:
                    previous.sessions.map(
                        (session, i) =>

                            i === index

                                ? {

                                    ...session,

                                    [field]:
                                        value

                                }

                                : session

                    )

            })
        );

    };


    /* ==========================================
       Save
    ========================================== */

    const saveSchedule = async () => {

        if (!date) {

            toast.error(
                "Please select a date"
            );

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


        try {

            setLoading(true);

            await api.put(

                `/doctor-date-schedules/${id}/date`,

                {

                    date,

                    isWorking:
                        schedule.isWorking,

                    sessions:
                        schedule.sessions,

                    slotDuration:
                        schedule.slotDuration,

                    maxPatients:
                        schedule.maxPatients,

                    reason:
                        schedule.reason

                }

            );

            toast.success(
                "Date schedule saved"
            );

        }

        catch (error: any) {

            toast.error(

                error.response?.data?.message ||

                "Unable to save schedule"

            );

        }

        finally {

            setLoading(false);

        }

    };


    /* ==========================================
       Minimum Date
    ========================================== */

    const today =
        new Date()
            .toISOString()
            .split("T")[0];


    return (

        <div className="max-w-5xl mx-auto space-y-6">

            {/* Header */}

            <div>

                <h1 className="text-3xl font-bold">

                    Doctor Date Schedule

                </h1>

                <p className="text-gray-500 mt-1">

                    Set appointment availability for a specific date.

                </p>

            </div>


            {/* Date */}

            <div className="bg-white rounded-2xl shadow p-6">

                <label className="block font-medium">

                    Select Date

                </label>

                <input

                    type="date"

                    min={today}

                    value={date}

                    onChange={e =>
                        setDate(e.target.value)
                    }

                    className="border rounded-lg p-3 mt-2"

                />

            </div>


            {date && (

                <>

                    {/* Working Status */}

                    <div className="bg-white rounded-2xl shadow p-6">

                        <div className="flex items-center justify-between">

                            <div>

                                <h2 className="text-xl font-semibold">

                                    Availability

                                </h2>

                                <p className="text-gray-500 text-sm mt-1">

                                    {date}

                                </p>

                            </div>


                            <label className="flex items-center gap-3">

                                <input

                                    type="checkbox"

                                    checked={
                                        schedule.isWorking
                                    }

                                    onChange={e =>

                                        setSchedule(
                                            previous => ({

                                                ...previous,

                                                isWorking:
                                                    e.target.checked

                                            })
                                        )

                                    }

                                    className="w-5 h-5"

                                />

                                <span className="font-medium">

                                    Doctor Available

                                </span>

                            </label>

                        </div>


                        {!schedule.isWorking && (

                            <div className="mt-5">

                                <label className="block font-medium">

                                    Reason

                                </label>

                                <input

                                    value={
                                        schedule.reason || ""
                                    }

                                    onChange={e =>

                                        setSchedule(
                                            previous => ({

                                                ...previous,

                                                reason:
                                                    e.target.value

                                            })
                                        )

                                    }

                                    placeholder="Doctor on leave / holiday / unavailable"

                                    className="w-full border rounded-lg p-3 mt-2"

                                />

                            </div>

                        )}

                    </div>


                    {/* Sessions */}

                    {schedule.isWorking && (

                        <div className="bg-white rounded-2xl shadow p-6">

                            <div className="flex items-center justify-between">

                                <div>

                                    <h2 className="text-xl font-semibold">

                                        Consultation Sessions

                                    </h2>

                                    <p className="text-gray-500 text-sm">

                                        Set the available timings for this date.

                                    </p>

                                </div>


                                <button

                                    type="button"

                                    onClick={addSession}

                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"

                                >

                                    + Add Session

                                </button>

                            </div>


                            <div className="space-y-4 mt-6">

                                {schedule.sessions.map(

                                    (session, index) => (

                                        <div

                                            key={index}

                                            className="grid md:grid-cols-[1fr_1fr_auto] gap-4 items-end border rounded-xl p-4"

                                        >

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


                                            <button

                                                type="button"

                                                onClick={() =>
                                                    removeSession(
                                                        index
                                                    )
                                                }

                                                className="border border-red-200 text-red-600 px-4 py-3 rounded-lg"

                                            >

                                                Remove

                                            </button>

                                        </div>

                                    )

                                )}

                            </div>

                        </div>

                    )}


                    {/* Slot Settings */}

                    {schedule.isWorking && (

                        <div className="bg-white rounded-2xl shadow p-6">

                            <h2 className="text-xl font-semibold">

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

                                            setSchedule(
                                                previous => ({

                                                    ...previous,

                                                    slotDuration:
                                                        Number(
                                                            e.target.value
                                                        )

                                                })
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

                                            setSchedule(
                                                previous => ({

                                                    ...previous,

                                                    maxPatients:
                                                        Number(
                                                            e.target.value
                                                        )

                                                })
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

                            disabled={loading}

                            className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white px-8 py-3 rounded-lg font-semibold"

                        >

                            {loading
                                ? "Saving..."
                                : "Save Date Schedule"}

                        </button>

                    </div>

                </>

            )}

        </div>

    );

};

export default DoctorDateSchedule;