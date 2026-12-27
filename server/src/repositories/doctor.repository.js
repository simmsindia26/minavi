
import Doctor from "../models/Doctor.js";

/* ==========================================
   Create
========================================== */

const create = (data) =>
    Doctor.create(data);

/* ==========================================
   Find All
========================================== */

const findAll = (filter = {}) =>
    Doctor.find(filter).sort({
        firstName: 1
    });

/* ==========================================
   Find By ID
========================================== */

const findById = (id) =>
    Doctor.findById(id);

/* ==========================================
   Find By Doctor ID
========================================== */

const findByDoctorId = (doctorId) =>
    Doctor.findOne({
        doctorId
    });

/* ==========================================
   Find By Mobile
========================================== */

const findByMobile = (mobile) =>
    Doctor.findOne({
        mobile
    });

/* ==========================================
   Find By Email
========================================== */

const findByEmail = (email) =>
    Doctor.findOne({
        email
    });

/* ==========================================
   Update
========================================== */

const update = (id, data) =>
    Doctor.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );

/* ==========================================
   Soft Delete
========================================== */

const remove = (id) =>
    Doctor.findByIdAndUpdate(
        id,
        {
            isActive: false
        },
        {
            new: true
        }
    );

/* ==========================================
   Search
========================================== */

const search = (keyword) =>
    Doctor.find({
        isActive: true,

        $or: [
            {
                doctorId: {
                    $regex: keyword,
                    $options: "i"
                }
            },
            {
                firstName: {
                    $regex: keyword,
                    $options: "i"
                }
            },
            {
                lastName: {
                    $regex: keyword,
                    $options: "i"
                }
            },
            {
                department: {
                    $regex: keyword,
                    $options: "i"
                }
            },
            {
                specialization: {
                    $regex: keyword,
                    $options: "i"
                }
            },
            {
                mobile: {
                    $regex: keyword,
                    $options: "i"
                }
            }
        ]
    });

/* ==========================================
   Active Doctors
   Used For Appointment Dropdown
========================================== */

const activeDoctors = () =>
    Doctor.find({
        isActive: true,
        acceptAppointments: true,
        consultationStatus: {
            $ne: "ON_LEAVE"
        }
    })
    .select(
        "_id doctorId firstName lastName department specialization consultationFee followUpFee"
    )
    .sort({
        firstName: 1
    });

/* ==========================================
   Available Doctors
========================================== */

const availableDoctors = () =>
    Doctor.find({
        isActive: true,
        acceptAppointments: true,
        consultationStatus: "AVAILABLE"
    });

/* ==========================================
   Department Doctors
========================================== */

const byDepartment = (department) =>
    Doctor.find({
        department,
        isActive: true
    });

/* ==========================================
   Update Schedule
========================================== */

const updateSchedule = (id, data) =>
    Doctor.findByIdAndUpdate(
        id,
        data,
        {
            new: true,
            runValidators: true
        }
    );

/* ==========================================
   Update Consultation Status
========================================== */

const updateConsultationStatus = (id, status) =>
    Doctor.findByIdAndUpdate(
        id,
        {
            consultationStatus: status
        },
        {
            new: true,
            runValidators: true
        }
    );

/* ==========================================
   Enable / Disable Booking
========================================== */

const updateAppointmentAvailability = (
    id,
    acceptAppointments
) =>
    Doctor.findByIdAndUpdate(
        id,
        {
            acceptAppointments
        },
        {
            new: true,
            runValidators: true
        }
    );

/* ==========================================
   Public Appointment Doctors

   Used by patient booking page.
   No authentication required.

   Returns doctors with their schedules
   and appointment configuration.
========================================== */

const publicAppointmentDoctors = () =>
    Doctor.find({
        isActive: true,
        acceptAppointments: true,
        consultationStatus: {
            $ne: "ON_LEAVE"
        }
    })
    .select(
        "_id doctorId firstName lastName department specialization qualification experience consultationFee followUpFee availableDays startTime endTime slotDuration maxPatientsPerDay isActive acceptAppointments consultationStatus"
    )
    .sort({
        firstName: 1
    });

/* ==========================================
   EXPORT REPOSITORY
========================================== */

export default {
    create,
    findAll,
    findById,
    findByDoctorId,
    findByMobile,
    findByEmail,
    update,
    remove,
    search,
    activeDoctors,
    availableDoctors,
    byDepartment,
    updateSchedule,
    updateConsultationStatus,
    updateAppointmentAvailability,
    publicAppointmentDoctors
};
