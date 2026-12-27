import repository
    from "../repositories/doctorDateSchedule.repository.js";


const getSchedule = (
    doctorId,
    date
) =>

    repository.findByDoctorAndDate(
        doctorId,
        date
    );


const getSchedules = (
    doctorId,
    from,
    to
) =>

    repository.findByDoctorAndDateRange(
        doctorId,
        from,
        to
    );


const saveSchedule = async (
    doctorId,
    data
) => {

    if (!data.date) {

        throw new Error(
            "Date is required"
        );

    }


    if (
        data.isWorking &&
        (
            !data.sessions ||
            data.sessions.length === 0
        )
    ) {

        throw new Error(
            "At least one session is required for a working day"
        );

    }


    return repository.upsert(

        doctorId,

        data.date,

        {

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

        }

    );

};


const deleteSchedule = (
    doctorId,
    date
) =>

    repository.remove(
        doctorId,
        date
    );


export default {

    getSchedule,

    getSchedules,

    saveSchedule,

    deleteSchedule

};