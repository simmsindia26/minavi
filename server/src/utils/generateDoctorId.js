import Doctor from "../models/Doctor.js";

const generateDoctorId = async () => {

    const count = await Doctor.countDocuments();

    const year = new Date().getFullYear().toString().slice(-2);

    return `DOC-${year}-${String(count + 1).padStart(4, "0")}`;

};

export default generateDoctorId;