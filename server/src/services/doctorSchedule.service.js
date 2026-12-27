import repository from "../repositories/doctorSchedule.repository.js";

/* ==========================================
   Create
========================================== */

const createSchedule = (data) =>
    repository.create(data);

/* ==========================================
   Get All
========================================== */

const getSchedules = () =>
    repository.findAll();

/* ==========================================
   Get By ID
========================================== */

const getSchedule = (id) =>
    repository.findById(id);

/* ==========================================
   Get Doctor Schedule
========================================== */

const getDoctorSchedule = (doctorId) =>
    repository.findByDoctor(doctorId);

/* ==========================================
   Get Day Schedule
========================================== */

const getDoctorDaySchedule = (
    doctorId,
    day
) =>
    repository.findByDoctorAndDay(
        doctorId,
        day
    );

/* ==========================================
   Save Weekly Schedule
========================================== */

const saveWeeklySchedule = async (
    doctorId,
    schedules
) => {

    const result = [];

    for (const item of schedules) {

        const schedule =
            await repository.updateByDoctorAndDay(

                doctorId,

                item.day,

                {

                    doctor: doctorId,

                    day: item.day,

                    isWorking:
                        item.isWorking,

                    sessions:
                        item.sessions,

                    slotDuration:
                        item.slotDuration,

                    maxPatients:
                        item.maxPatients

                }

            );

        result.push(schedule);

    }

    return result;

};

/* ==========================================
   Update
========================================== */

const updateSchedule = (
    id,
    data
) =>
    repository.update(
        id,
        data
    );

/* ==========================================
   Delete
========================================== */

const deleteSchedule = (id) =>
    repository.remove(id);

export default {

    createSchedule,

    getSchedules,

    getSchedule,

    getDoctorSchedule,

    getDoctorDaySchedule,

    saveWeeklySchedule,

    updateSchedule,

    deleteSchedule

};