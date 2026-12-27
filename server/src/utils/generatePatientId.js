import Patient from "../models/Patient.js";

const generatePatientId = async () => {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = String(now.getFullYear()).slice(-2);

    const suffix = `${day}-${month}-${year}`;

    const lastPatient = await Patient.findOne({
        patientId: { $regex: `${suffix}$` }
    }).sort({ createdAt: -1 });

    let serial = 1;

    if (lastPatient) {
        serial = parseInt(lastPatient.patientId.split("-")[0]) + 1;
    }

    return `${String(serial).padStart(3, "0")}-${suffix}`;
};

export default generatePatientId;