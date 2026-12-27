
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock3,
  Users,
  Sun,
  Moon,
  Save,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Coffee,
  CalendarClock,
  Plus,
  Trash2,
  Stethoscope,
  CalendarOff,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";
import useDoctorAuthStore from "../../store/doctorAuthStore";

type Tab = "weekly" | "date";

interface Session {
  startTime: string;
  endTime: string;
}

interface WeeklySchedule {
  day: string;
  isWorking: boolean;
  slotDuration: number;
  maxPatients: number;
  sessions: Session[];
}

interface DateSchedule {
  date: string;
  isWorking: boolean;
  sessions: Session[];
  slotDuration: number;
  maxPatients: number;
  reason: string;
}

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const defaultSessions = (): Session[] => [
  { startTime: "09:00", endTime: "13:00" },
  { startTime: "15:00", endTime: "19:00" },
];

const defaultWeeklyDay = (day: string): WeeklySchedule => ({
  day,
  isWorking: true,
  slotDuration: 15,
  maxPatients: 40,
  sessions: defaultSessions(),
});

const defaultDateSchedule = (date: string): DateSchedule => ({
  date,
  isWorking: true,
  sessions: [{ startTime: "09:00", endTime: "13:00" }],
  slotDuration: 15,
  maxPatients: 40,
  reason: "",
});

const today = new Date().toLocaleDateString("en-CA");

const DoctorSchedule = () => {
  const doctor = useDoctorAuthStore((state) => state.doctor);
  const doctorId = doctor?._id;

  const [activeTab, setActiveTab] = useState<Tab>("weekly");

  // Weekly schedule state
  const [weeklySchedule, setWeeklySchedule] = useState<WeeklySchedule[]>(
    DAYS.map(defaultWeeklyDay)
  );

  const [weeklyLoading, setWeeklyLoading] = useState(true);
  const [weeklySaving, setWeeklySaving] = useState(false);

  // Date schedule state
  const [selectedDate, setSelectedDate] = useState("");
  const [dateSchedule, setDateSchedule] = useState<DateSchedule>(
    defaultDateSchedule("")
  );

  const [dateLoading, setDateLoading] = useState(false);
  const [dateSaving, setDateSaving] = useState(false);
  const [dateLoaded, setDateLoaded] = useState(false);

  /* =====================================================
     LOAD WEEKLY SCHEDULE
  ===================================================== */

  useEffect(() => {
    if (!doctorId) {
      setWeeklyLoading(false);
      return;
    }

    loadWeeklySchedule();
  }, [doctorId]);

  const loadWeeklySchedule = async () => {
    try {
      setWeeklyLoading(true);

      const res = await api.get(
        `/doctor-schedules/doctor/${doctorId}`
      );

      const existing = Array.isArray(res.data?.data)
        ? res.data.data
        : [];

      const week = DAYS.map((day) => {
        const found = existing.find(
          (item: WeeklySchedule) => item.day === day
        );

        if (!found) return defaultWeeklyDay(day);

        return {
          ...defaultWeeklyDay(day),
          ...found,
          day,
          sessions:
            found.sessions?.length
              ? found.sessions
              : defaultSessions(),
        };
      });

      setWeeklySchedule(week);
    } catch (error: any) {
      console.error("Weekly schedule error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load weekly schedule"
      );
    } finally {
      setWeeklyLoading(false);
    }
  };

  /* =====================================================
     UPDATE WEEKLY SCHEDULE
  ===================================================== */

  const updateWeeklyField = (
    index: number,
    field: keyof WeeklySchedule,
    value: string | number | boolean
  ) => {
    setWeeklySchedule((previous) =>
      previous.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    );
  };

  const updateWeeklySession = (
    dayIndex: number,
    sessionIndex: number,
    field: keyof Session,
    value: string
  ) => {
    setWeeklySchedule((previous) =>
      previous.map((day, index) => {
        if (index !== dayIndex) return day;

        const sessions = [...day.sessions];

        sessions[sessionIndex] = {
          ...sessions[sessionIndex],
          [field]: value,
        };

        return { ...day, sessions };
      })
    );
  };

  const saveWeeklySchedule = async () => {
    if (!doctorId) {
      toast.error("Doctor information not found");
      return;
    }

    for (const day of weeklySchedule) {
      if (!day.isWorking) continue;

      if (day.slotDuration <= 0 || day.maxPatients <= 0) {
        toast.error(`Invalid settings for ${day.day}`);
        return;
      }

      if (!day.sessions.length) {
        toast.error(`Add a session for ${day.day}`);
        return;
      }

      for (const session of day.sessions) {
        if (
          !session.startTime ||
          !session.endTime ||
          session.startTime >= session.endTime
        ) {
          toast.error(`Invalid session timing for ${day.day}`);
          return;
        }
      }
    }

    try {
      setWeeklySaving(true);

      await api.put(
        `/doctor-schedules/doctor/${doctorId}`,
        weeklySchedule
      );

      toast.success("Weekly schedule saved successfully");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to save weekly schedule"
      );
    } finally {
      setWeeklySaving(false);
    }
  };

  /* =====================================================
     LOAD DATE-WISE SCHEDULE
  ===================================================== */

  useEffect(() => {
    if (!doctorId || !selectedDate) return;

    loadDateSchedule();
  }, [doctorId, selectedDate]);

  const loadDateSchedule = async () => {
    try {
      setDateLoading(true);
      setDateLoaded(false);

      const res = await api.get(
        `/doctor-date-schedules/${doctorId}/date?date=${selectedDate}`
      );

      const data = res.data?.data;

      if (data) {
        setDateSchedule({
          date: selectedDate,
          isWorking: data.isWorking,
          sessions: data.sessions || [],
          slotDuration: data.slotDuration || 15,
          maxPatients: data.maxPatients || 40,
          reason: data.reason || "",
        });
      } else {
        setDateSchedule(defaultDateSchedule(selectedDate));
      }

      setDateLoaded(true);
    } catch (error: any) {
      console.error("Date schedule error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load date schedule"
      );
    } finally {
      setDateLoading(false);
    }
  };

  /* =====================================================
     DATE SCHEDULE SESSION MANAGEMENT
  ===================================================== */

  const updateDateField = (
    field: keyof DateSchedule,
    value: string | number | boolean
  ) => {
    setDateSchedule((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const addDateSession = () => {
    setDateSchedule((previous) => ({
      ...previous,
      sessions: [
        ...previous.sessions,
        { startTime: "15:00", endTime: "18:00" },
      ],
    }));
  };

  const removeDateSession = (index: number) => {
    setDateSchedule((previous) => ({
      ...previous,
      sessions: previous.sessions.filter(
        (_, i) => i !== index
      ),
    }));
  };

  const updateDateSession = (
    index: number,
    field: keyof Session,
    value: string
  ) => {
    setDateSchedule((previous) => ({
      ...previous,
      sessions: previous.sessions.map((session, i) =>
        i === index
          ? { ...session, [field]: value }
          : session
      ),
    }));
  };

  /* =====================================================
     SAVE DATE SCHEDULE
  ===================================================== */

  const saveDateSchedule = async () => {
    if (!doctorId || !selectedDate) {
      toast.error("Please select a date");
      return;
    }

    if (
      dateSchedule.isWorking &&
      dateSchedule.sessions.length === 0
    ) {
      toast.error("Add at least one consultation session");
      return;
    }

    if (dateSchedule.isWorking) {
      for (const session of dateSchedule.sessions) {
        if (
          !session.startTime ||
          !session.endTime ||
          session.startTime >= session.endTime
        ) {
          toast.error("Please enter valid session timings");
          return;
        }
      }
    }

    if (
      dateSchedule.slotDuration <= 0 ||
      dateSchedule.maxPatients <= 0
    ) {
      toast.error("Enter valid appointment settings");
      return;
    }

    try {
      setDateSaving(true);

      await api.put(
        `/doctor-date-schedules/${doctorId}/date`,
        {
          date: selectedDate,
          isWorking: dateSchedule.isWorking,
          sessions: dateSchedule.sessions,
          slotDuration: dateSchedule.slotDuration,
          maxPatients: dateSchedule.maxPatients,
          reason: dateSchedule.reason,
        }
      );

      toast.success("Date schedule saved successfully");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
          "Unable to save date schedule"
      );
    } finally {
      setDateSaving(false);
    }
  };

  /* =====================================================
     SUMMARY
  ===================================================== */

  const workingDays = weeklySchedule.filter(
    (day) => day.isWorking
  ).length;

  const weeklyCapacity = weeklySchedule
    .filter((day) => day.isWorking)
    .reduce((total, day) => total + day.maxPatients, 0);

  const weeklySessions = weeklySchedule
    .filter((day) => day.isWorking)
    .reduce((total, day) => total + day.sessions.length, 0);

  if (!doctorId) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <p className="font-semibold text-red-600">
          Doctor information not found. Please log in again.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">

      {/* HEADER */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
          <CalendarClock size={17} />
          DOCTOR WORKSPACE
        </div>

        <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
          My Schedule
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Manage your regular availability and special date-wise consultation timings.
        </p>
      </div>

      {/* TABS */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2">
        <button
          type="button"
          onClick={() => setActiveTab("weekly")}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
            activeTab === "weekly"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
          }`}
        >
          <CalendarDays size={18} />
          Weekly Schedule
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("date")}
          className={`flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
            activeTab === "date"
              ? "bg-blue-600 text-white shadow-md"
              : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
          }`}
        >
          <CalendarClock size={18} />
          Date-wise Schedule
        </button>
      </div>

      {/* WEEKLY TAB */}
      {activeTab === "weekly" && (
        <div className="space-y-6">

          {/* SUMMARY */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <SummaryCard
              title="Working Days"
              value={`${workingDays} / 7`}
              subtitle="Weekly availability"
              icon={<CalendarDays size={21} />}
            />

            <SummaryCard
              title="Consultation Sessions"
              value={weeklySessions}
              subtitle="Active weekly sessions"
              icon={<Clock3 size={21} />}
            />

            <SummaryCard
              title="Weekly Capacity"
              value={weeklyCapacity}
              subtitle="Maximum patient capacity"
              icon={<Users size={21} />}
            />
          </div>

          {/* WEEKLY HEADING */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Weekly Availability
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Configure your regular working days and sessions.
              </p>
            </div>

            <button
              type="button"
              onClick={loadWeeklySchedule}
              disabled={weeklyLoading}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw
                size={16}
                className={weeklyLoading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          {weeklyLoading ? (
            <LoadingState label="Loading weekly schedule..." />
          ) : (
            <div className="space-y-4">
              {weeklySchedule.map((day, index) => (
                <div
                  key={day.day}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold ${
                        day.isWorking
                          ? "bg-blue-50 text-blue-700"
                          : "bg-slate-100 text-slate-500"
                      }`}>
                        {day.day.slice(0, 3).toUpperCase()}
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-800">
                          {day.day}
                        </h3>

                        <p className="text-xs text-slate-500">
                          {day.isWorking
                            ? "Consultation available"
                            : "Day off"}
                        </p>
                      </div>

                      <span className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex ${
                        day.isWorking
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}>
                        {day.isWorking ? (
                          <CheckCircle2 size={13} className="mr-1" />
                        ) : (
                          <XCircle size={13} className="mr-1" />
                        )}
                        {day.isWorking ? "Working" : "Day Off"}
                      </span>
                    </div>

                    <label className="flex cursor-pointer items-center gap-3">
                      <span className="text-sm font-medium text-slate-600">
                        Working Day
                      </span>

                      <input
                        type="checkbox"
                        checked={day.isWorking}
                        onChange={(e) =>
                          updateWeeklyField(
                            index,
                            "isWorking",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 accent-blue-600"
                      />
                    </label>
                  </div>

                  {day.isWorking ? (
                    <div className="space-y-5 p-5">

                      <div className="grid gap-4 lg:grid-cols-2">
                        {day.sessions.map((session, sessionIndex) => (
                          <SessionEditor
                            key={sessionIndex}
                            title={
                              sessionIndex === 0
                                ? "Morning Session"
                                : sessionIndex === 1
                                ? "Evening Session"
                                : `Session ${sessionIndex + 1}`
                            }
                            icon={
                              sessionIndex === 0
                                ? <Sun size={19} />
                                : <Moon size={19} />
                            }
                            session={session}
                            onStart={(value) =>
                              updateWeeklySession(
                                index,
                                sessionIndex,
                                "startTime",
                                value
                              )
                            }
                            onEnd={(value) =>
                              updateWeeklySession(
                                index,
                                sessionIndex,
                                "endTime",
                                value
                              )
                            }
                          />
                        ))}
                      </div>

                      <div className="grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                        <NumberField
                          label="Slot Duration"
                          suffix="Minutes"
                          value={day.slotDuration}
                          onChange={(value) =>
                            updateWeeklyField(
                              index,
                              "slotDuration",
                              value
                            )
                          }
                        />

                        <NumberField
                          label="Maximum Patients"
                          suffix="Patients"
                          value={day.maxPatients}
                          onChange={(value) =>
                            updateWeeklyField(
                              index,
                              "maxPatients",
                              value
                            )
                          }
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center py-8 text-center">
                      <Coffee size={24} className="text-slate-400" />
                      <p className="mt-2 text-sm font-semibold text-slate-600">
                        No consultations scheduled
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <SaveButton
            loading={weeklySaving}
            onClick={saveWeeklySchedule}
            label="Save Weekly Schedule"
          />
        </div>
      )}

      {/* DATE-WISE TAB */}
      {activeTab === "date" && (
        <div className="space-y-6">

          {/* DATE SELECTOR */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <CalendarDays size={20} />
              </div>

              <div>
                <h2 className="font-bold text-slate-800">
                  Select Schedule Date
                </h2>
                <p className="text-xs text-slate-500">
                  Configure availability for a particular date.
                </p>
              </div>
            </div>

            <input
              type="date"
              min={today}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {!selectedDate ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <CalendarClock
                size={35}
                className="mx-auto text-slate-300"
              />
              <h3 className="mt-4 font-bold text-slate-700">
                Select a date to continue
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Choose a date to manage your special availability.
              </p>
            </div>
          ) : dateLoading ? (
            <LoadingState label="Loading date schedule..." />
          ) : dateLoaded ? (
            <div className="space-y-5">

              {/* AVAILABILITY */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      Date Availability
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      {selectedDate}
                    </p>
                  </div>

                  <label className="flex cursor-pointer items-center gap-3">
                    <span className="text-sm font-semibold text-slate-600">
                      Available
                    </span>

                    <input
                      type="checkbox"
                      checked={dateSchedule.isWorking}
                      onChange={(e) =>
                        updateDateField(
                          "isWorking",
                          e.target.checked
                        )
                      }
                      className="h-5 w-5 accent-blue-600"
                    />
                  </label>
                </div>

                {!dateSchedule.isWorking && (
                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Reason for unavailability
                    </label>

                    <input
                      value={dateSchedule.reason}
                      onChange={(e) =>
                        updateDateField("reason", e.target.value)
                      }
                      placeholder="Doctor on leave / holiday / unavailable"
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                )}
              </div>

              {/* DATE SESSIONS */}
              {dateSchedule.isWorking && (
                <>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-800">
                          Consultation Sessions
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                          Configure timings for this date.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={addDateSession}
                        className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                      >
                        <Plus size={17} />
                        Add Session
                      </button>
                    </div>

                    <div className="mt-5 space-y-4">
                      {dateSchedule.sessions.map((session, index) => (
                        <div
                          key={index}
                          className="rounded-xl border border-slate-200 p-4"
                        >
                          <div className="mb-4 flex items-center justify-between">
                            <p className="text-sm font-bold text-slate-700">
                              Session {index + 1}
                            </p>

                            <button
                              type="button"
                              onClick={() => removeDateSession(index)}
                              className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                            >
                              <Trash2 size={14} />
                              Remove
                            </button>
                          </div>

                          <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                              <label className="mb-2 block text-xs font-semibold text-slate-500">
                                Start Time
                              </label>

                              <input
                                type="time"
                                value={session.startTime}
                                onChange={(e) =>
                                  updateDateSession(
                                    index,
                                    "startTime",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                              />
                            </div>

                            <div>
                              <label className="mb-2 block text-xs font-semibold text-slate-500">
                                End Time
                              </label>

                              <input
                                type="time"
                                value={session.endTime}
                                onChange={(e) =>
                                  updateDateSession(
                                    index,
                                    "endTime",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                              />
                            </div>
                          </div>
                        </div>
                      ))}

                      {dateSchedule.sessions.length === 0 && (
                        <p className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                          No sessions added yet.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* SETTINGS */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
                    <h2 className="text-lg font-bold text-slate-800">
                      Appointment Settings
                    </h2>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <NumberField
                        label="Slot Duration"
                        suffix="Minutes"
                        value={dateSchedule.slotDuration}
                        onChange={(value) =>
                          updateDateField("slotDuration", value)
                        }
                      />

                      <NumberField
                        label="Maximum Patients"
                        suffix="Patients"
                        value={dateSchedule.maxPatients}
                        onChange={(value) =>
                          updateDateField("maxPatients", value)
                        }
                      />
                    </div>
                  </div>
                </>
              )}

              {/* SAVE DATE */}
              <SaveButton
                loading={dateSaving}
                onClick={saveDateSchedule}
                label="Save Date Schedule"
              />
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

/* =====================================================
   REUSABLE COMPONENTS
===================================================== */

const SummaryCard = ({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5">
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
      {icon}
    </div>

    <p className="mt-4 text-sm text-slate-500">{title}</p>
    <h3 className="mt-1 text-2xl font-bold text-slate-900">
      {value}
    </h3>
    <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
  </div>
);

const NumberField = ({
  label,
  suffix,
  value,
  onChange,
}: {
  label: string;
  suffix: string;
  value: number;
  onChange: (value: number) => void;
}) => (
  <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
    <label className="mb-2 block text-sm font-semibold text-slate-700">
      {label}
    </label>

    <div className="relative">
      <input
        type="number"
        min={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 pr-20 text-sm font-semibold outline-none focus:border-blue-500"
      />

      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
        {suffix}
      </span>
    </div>
  </div>
);

const SessionEditor = ({
  title,
  icon,
  session,
  onStart,
  onEnd,
}: {
  title: string;
  icon: React.ReactNode;
  session: Session;
  onStart: (value: string) => void;
  onEnd: (value: string) => void;
}) => (
  <div className="overflow-hidden rounded-xl border border-slate-200">
    <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
        {icon}
      </div>

      <h4 className="text-sm font-bold text-slate-800">
        {title}
      </h4>
    </div>

    <div className="grid grid-cols-2 gap-3 p-4">
      <div>
        <label className="mb-2 block text-xs font-semibold text-slate-500">
          Start Time
        </label>
        <input
          type="time"
          value={session.startTime}
          onChange={(e) => onStart(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-slate-200 p-3 text-sm"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs font-semibold text-slate-500">
          End Time
        </label>
        <input
          type="time"
          value={session.endTime}
          onChange={(e) => onEnd(e.target.value)}
          className="w-full min-w-0 rounded-lg border border-slate-200 p-3 text-sm"
        />
      </div>
    </div>
  </div>
);

const SaveButton = ({
  loading,
  onClick,
  label,
}: {
  loading: boolean;
  onClick: () => void;
  label: string;
}) => (
  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50 p-5">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
        <Stethoscope size={20} />
      </div>

      <div>
        <h3 className="text-sm font-bold text-slate-800">
          Update your availability
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Save your changes to update your schedule.
        </p>
      </div>
    </div>

    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
    >
      {loading ? (
        <RefreshCw size={17} className="animate-spin" />
      ) : (
        <Save size={17} />
      )}

      {loading ? "Saving..." : label}
    </button>
  </div>
);

const LoadingState = ({ label }: { label: string }) => (
  <div className="flex min-h-52 items-center justify-center rounded-2xl border border-slate-200 bg-white">
    <div className="text-center">
      <RefreshCw
        size={28}
        className="mx-auto animate-spin text-blue-600"
      />
      <p className="mt-3 text-sm text-slate-500">{label}</p>
    </div>
  </div>
);

export default DoctorSchedule;
