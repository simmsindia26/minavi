import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";

const days = [

    "Monday",

    "Tuesday",

    "Wednesday",

    "Thursday",

    "Friday",

    "Saturday",

    "Sunday"

];

const DoctorSchedule = () => {
     const navigate = useNavigate();

    const [schedule, setSchedule] = useState<any>({

        availableDays: [],

        startTime: "09:00",

        endTime: "17:00",

        slotDuration: 15,

        maxPatientsPerDay: 40

    });

    useEffect(() => {

        load();

    }, []);

    const load = async () => {

        try {

            const res = await api.get(
                "/doctor/profile"
            );

            setSchedule({

                availableDays:

                res.data.data.availableDays,

                startTime:

                res.data.data.startTime,

                endTime:

                res.data.data.endTime,

                slotDuration:

                res.data.data.slotDuration,

                maxPatientsPerDay:

                res.data.data.maxPatientsPerDay

            });

        }

        catch {

            toast.error(
                "Unable"
            );

        }

    };

    const save = async () => {

        try {

            await api.put(

                "/doctor/schedule",

                schedule

            );

            toast.success(
                "Schedule Updated"
            );

        }

        catch {

            toast.error(
                "Unable"
            );

        }

    };

    const toggleDay = (

        day:string

    ) => {

        if(

            schedule.availableDays.includes(day)

        ){

            setSchedule({

                ...schedule,

                availableDays:

                schedule.availableDays.filter(

                    (d:string)=>d!==day

                )

            });

        }

        else{

            setSchedule({

                ...schedule,

                availableDays:[

                    ...schedule.availableDays,

                    day

                ]

            });

        }

    };

    return(

        <div className="max-w-5xl mx-auto space-y-6">

            <div className="bg-white rounded-xl shadow p-8">

                <h2 className="text-3xl font-bold">

                    My Schedule

                </h2>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

                <h3 className="font-bold mb-5">

                    Available Days

                </h3>

                <div className="flex flex-wrap gap-3">

                    {

                        days.map(day=>(

                            <button

                                key={day}

                                onClick={()=>toggleDay(day)}

                                className={`px-5 py-2 rounded-lg

                                ${

                                    schedule.availableDays.includes(day)

                                    ?

                                    "bg-blue-600 text-white"

                                    :

                                    "bg-slate-200"

                                }`}

                            >

                                {day}

                            </button>

                        ))

                    }

                </div>

                <div className="grid grid-cols-2 gap-5 mt-8">

                    <div>

                        <label>

                            Start Time

                        </label>

                        <input

                            type="time"

                            value={schedule.startTime}

                            onChange={(e)=>

                                setSchedule({

                                    ...schedule,

                                    startTime:

                                    e.target.value

                                })

                            }

                            className="border rounded-lg p-3 w-full"

                        />

                    </div>

                    <div>

                        <label>

                            End Time

                        </label>

                        <input

                            type="time"

                            value={schedule.endTime}

                            onChange={(e)=>

                                setSchedule({

                                    ...schedule,

                                    endTime:

                                    e.target.value

                                })

                            }

                            className="border rounded-lg p-3 w-full"

                        />

                    </div>

                    <div>

                        <label>

                            Slot Duration

                        </label>

                        <input

                            type="number"

                            value={schedule.slotDuration}

                            onChange={(e)=>

                                setSchedule({

                                    ...schedule,

                                    slotDuration:

                                    Number(e.target.value)

                                })

                            }

                            className="border rounded-lg p-3 w-full"

                        />

                    </div>

                    <div>

                        <label>

                            Maximum Patients

                        </label>

                        <input

                            type="number"

                            value={schedule.maxPatientsPerDay}

                            onChange={(e)=>

                                setSchedule({

                                    ...schedule,

                                    maxPatientsPerDay:

                                    Number(e.target.value)

                                })

                            }

                            className="border rounded-lg p-3 w-full"

                        />

                    </div>

                </div>

               <div className="mt-8 flex flex-wrap gap-3">

    <button

        type="button"

        onClick={() =>
            navigate(
                "/doctor/date-schedule"
            )
        }

        className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold"

    >

        Date Schedule

    </button>


    <button

        type="button"

        onClick={save}

        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"

    >

        Save Schedule

    </button>

</div>
            </div>

        </div>

    );

};

export default DoctorSchedule;