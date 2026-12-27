import Patient from "../models/Patient.js";

/* ==========================================
   Create
========================================== */

const create = (data) =>
    Patient.create(data);


/* ==========================================
   Find All
========================================== */

const findAll = (filter = {}) =>
    Patient.find(filter)
        .sort({
            createdAt: -1
        });


/* ==========================================
   Find By Mongo ID
   +password required for password operations
========================================== */

const findById = (id, includePassword = false) => {

    const query = Patient.findById(id);

    if (includePassword) {
        query.select("+password");
    }

    return query;
};


/* ==========================================
   Find By Patient ID
   +password required for login
========================================== */

const findByPatientId = (
    patientId,
    includePassword = false
) => {

    const query =
        Patient.findOne({
            patientId
        });

    if (includePassword) {
        query.select("+password");
    }

    return query;
};


/* ==========================================
   Find By Mobile
========================================== */

const findByMobile = (mobile) =>
    Patient.findOne({
        mobile
    });


/* ==========================================
   Find By Email
========================================== */

const findByEmail = (email) =>
    Patient.findOne({
        email
    });


/* ==========================================
   Update
========================================== */

const update = (id, data) =>
    Patient.findByIdAndUpdate(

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
    Patient.findByIdAndUpdate(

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
    Patient.find({

        $or: [

            {
                patientId: {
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
                mobile: {
                    $regex: keyword,
                    $options: "i"
                }
            },

            {
                email: {
                    $regex: keyword,
                    $options: "i"
                }
            }

        ]

    });


export default {

    create,

    findAll,

    findById,

    findByPatientId,

    findByMobile,

    findByEmail,

    update,

    remove,

    search

};