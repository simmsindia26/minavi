import { useEffect, useState } from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

import toast from "react-hot-toast";

import api from "../../api/axios";

const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];

interface Session {

    startTime: string;

    endTime: string;

}

interface Schedule {

    day: string;

    isWorking: boolean;

    slotDuration: number;

    maxPatients: number;

    sessions: Session[];

}

const defaultSchedule = (day: string): Schedule => ({

    day,

    isWorking: true,

    slotDuration: 15,

    maxPatients: 40,

    sessions: [

        {

            startTime: "09:00",

            endTime: "13:00"

        },

        {

            startTime: "15:00",

            endTime: "19:00"

        }

    ]

});

const DoctorSchedule = () => {

    const { id } = useParams();
     const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [schedule, setSchedule] = useState<Schedule[]>([]);

    useEffect(() => {

        loadSchedule();

    }, []);

    const loadSchedule = async () => {

        try {

            const res = await api.get(

                `/doctor-schedules/doctor/${id}`

            );

            const existing = res.data.data;

            const week = DAYS.map(day => {

                const found = existing.find(

                    (x: Schedule) => x.day === day

                );

                return found || defaultSchedule(day);

            });

            setSchedule(week);

        }

        catch {

            setSchedule(

                DAYS.map(defaultSchedule)

            );

        }

        finally {

            setLoading(false);

        }

    };

    const updateField = (

        index: number,

        field: keyof Schedule,

        value: any

    ) => {

        const copy = [...schedule];

        copy[index] = {

            ...copy[index],

            [field]: value

        };

        setSchedule(copy);

    };

    const updateSession = (

        index: number,

        sessionIndex: number,

        field: keyof Session,

        value: string

    ) => {

        const copy = [...schedule];

        copy[index].sessions[sessionIndex][field] = value;

        setSchedule(copy);

    };

    const save = async () => {

        try {

            setSaving(true);

            await api.put(

                `/doctor-schedules/doctor/${id}`,

                schedule

            );

            toast.success(

                "Schedule Saved"

            );

        }

        catch {

            toast.error(

                "Unable to save schedule"

            );

        }

        finally {

            setSaving(false);

        }

    };

    if (loading)

        return <div>Loading...</div>;

    return (

        <div className="max-w-7xl mx-auto space-y-6">

         <div className="flex justify-between items-center">

    <div>

        <h1 className="text-3xl font-bold">

            Doctor Schedule

        </h1>

        <p className="text-gray-500">

            Weekly Availability

        </p>

    </div>


    <div className="flex items-center gap-3">

        <button

            type="button"

            onClick={() =>
                navigate(
                    `/doctor/${id}/date-schedule`
                )
            }

            className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium"

        >

            Date Schedule

        </button>


        <button

            onClick={save}

            disabled={saving}

            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"

        >

            {

                saving

                    ? "Saving..."

                    : "Save Schedule"

            }

        </button>

    </div>

</div>

            {

                schedule.map((item, index) => (

                    <div

                        key={item.day}

                        className="bg-white rounded-xl shadow p-6"

                    >

                        <div className="flex justify-between items-center mb-6">

                            <h2 className="text-xl font-bold">

                                {item.day}

                            </h2>

                            <label className="flex items-center gap-3">

                                <input

                                    type="checkbox"

                                    checked={item.isWorking}

                                    onChange={(e) =>

                                        updateField(

                                            index,

                                            "isWorking",

                                            e.target.checked

                                        )

                                    }

                                />

                                Working

                            </label>

                        </div>

                        {

                            item.isWorking && (

                                <>

                                    <div className="grid md:grid-cols-2 gap-6">

                                        <div className="border rounded-xl p-5">

                                            <h4 className="font-semibold mb-4">

                                                Morning Session

                                            </h4>

                                            <div className="grid grid-cols-2 gap-4">

                                                <input

                                                    type="time"

                                                    value={item.sessions[0].startTime}

                                                    onChange={(e) =>

                                                        updateSession(

                                                            index,

                                                            0,

                                                            "startTime",

                                                            e.target.value

                                                        )

                                                    }

                                                    className="border rounded-lg p-3"

                                                />

                                                <input

                                                    type="time"

                                                    value={item.sessions[0].endTime}

                                                    onChange={(e) =>

                                                        updateSession(

                                                            index,

                                                            0,

                                                            "endTime",

                                                            e.target.value

                                                        )

                                                    }

                                                    className="border rounded-lg p-3"

                                                />

                                            </div>

                                        </div>

                                        <div className="border rounded-xl p-5">

                                            <h4 className="font-semibold mb-4">

                                                Evening Session

                                            </h4>

                                            <div className="grid grid-cols-2 gap-4">

                                                <input

                                                    type="time"

                                                    value={item.sessions[1].startTime}

                                                    onChange={(e) =>

                                                        updateSession(

                                                            index,

                                                            1,

                                                            "startTime",

                                                            e.target.value

                                                        )

                                                    }

                                                    className="border rounded-lg p-3"

                                                />

                                                <input

                                                    type="time"

                                                    value={item.sessions[1].endTime}

                                                    onChange={(e) =>

                                                        updateSession(

                                                            index,

                                                            1,

                                                            "endTime",

                                                            e.target.value

                                                        )

                                                    }

                                                    className="border rounded-lg p-3"

                                                />

                                            </div>

                                        </div>

                                    </div>

                                    <div className="grid md:grid-cols-2 gap-5 mt-6">

                                        <div>

                                            <label>

                                                Slot Duration (Minutes)

                                            </label>

                                            <input

                                                type="number"

                                                value={item.slotDuration}

                                                onChange={(e) =>

                                                    updateField(

                                                        index,

                                                        "slotDuration",

                                                        Number(e.target.value)

                                                    )

                                                }

                                                className="border rounded-lg w-full p-3 mt-2"

                                            />

                                        </div>

                                        <div>

                                            <label>

                                                Maximum Patients

                                            </label>

                                            <input

                                                type="number"

                                                value={item.maxPatients}

                                                onChange={(e) =>

                                                    updateField(

                                                        index,

                                                        "maxPatients",

                                                        Number(e.target.value)

                                                    )

                                                }

                                                className="border rounded-lg w-full p-3 mt-2"

                                            />

                                        </div>

                                    </div>

                                </>

                            )

                        }

                    </div>

                ))

            }

        </div>

    );

};

export default DoctorSchedule;