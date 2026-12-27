
import Prescription from "../models/Prescription.js";
import Consultation from "../models/Consultation.js";
import Doctor from "../models/Doctor.js";

/* Generate prescription number */
const generatePrescriptionNumber = async () => {
    const year = String(new Date().getFullYear()).slice(-2);
    const count = await Prescription.countDocuments();

    return `RX-${year}-${String(count + 1).padStart(5, "0")}`;
};

/* Normalize medicine items */
const normalizeMedicines = (medicines = []) => {
    if (!Array.isArray(medicines)) {
        throw new Error("Prescription items must be an array");
    }

    return medicines.map((item) => {
        const type = item.type || "REMEDY";

        if (!["REMEDY", "MOTHER_TINCTURE"].includes(type)) {
            throw new Error(`Invalid prescription item type: ${type}`);
        }

        const medicineName = String(item.medicineName || "").trim();

        if (!medicineName) {
            throw new Error("Every prescription item must have a name");
        }

        return {
            medicineName,
            type,
            strength: item.strength || "",
            dosage: item.dosage || "",
            frequency: item.frequency || "",
            duration: item.duration || "",
            route: item.route || "Oral",
            foodTiming: item.foodTiming || "After Food",
            instructions: item.instructions || ""
        };
    });
};

/* Populate prescription */
const populatePrescription = (query) => {
    return query
        .populate("patient", "patientId firstName lastName mobile gender dob bloodGroup")
        .populate("doctor", "doctorId firstName lastName specialization department qualification registrationNumber")
        .populate("consultation");
};

/* Generate prescription */
const createPrescription = async (consultationId, doctorId, data = {}) => {
    if (!consultationId) {
        throw new Error("Consultation ID is required");
    }

    const consultation = await Consultation.findById(consultationId);

    if (!consultation) {
        throw new Error("Consultation not found");
    }

    if (
        doctorId &&
        consultation.doctor?.toString() !== doctorId.toString()
    ) {
        throw new Error("You are not authorized for this consultation");
    }

    const existing = await Prescription.findOne({
        consultation: consultation._id
    });

    if (existing) {
        throw new Error("Prescription already exists for this consultation");
    }

    const doctor = await Doctor.findById(consultation.doctor);

    if (!doctor) {
        throw new Error("Doctor not found");
    }

    const medicines = normalizeMedicines(data.medicines || []);

    const prescriptionNo = await generatePrescriptionNumber();

    const prescription = await Prescription.create({
        prescriptionNo,
        patient: consultation.patient,
        doctor: consultation.doctor,
        consultation: consultation._id,
        diagnosis: data.diagnosis || [],
        medicines,
        advice: data.advice || "",
        labTests: data.labTests || [],
        followUpDate: data.followUpDate || null,
        notes: data.notes || "",
        status: "DRAFT"
    });

    return populatePrescription(
        Prescription.findById(prescription._id)
    );
};

/* Get all */
const getPrescriptions = async () => {
    return populatePrescription(
        Prescription.find().sort({ createdAt: -1 })
    );
};

/* Get patient prescriptions */
const getPatientPrescriptions = async (patientId) => {
    return populatePrescription(
        Prescription.find({ patient: patientId }).sort({ createdAt: -1 })
    );
};

/* Get by ID */
const getPrescription = async (id) => {
    return populatePrescription(
        Prescription.findById(id)
    );
};

/* Get by consultation */
const getPrescriptionByConsultation = async (consultationId) => {
    return populatePrescription(
        Prescription.findOne({ consultation: consultationId })
    );
};

/* Update draft */
const updatePrescription = async (id, data) => {
    const prescription = await Prescription.findById(id);

    if (!prescription) {
        throw new Error("Prescription not found");
    }

    if (prescription.status === "FINALIZED") {
        throw new Error("Finalized prescriptions cannot be edited");
    }

    if (data.medicines !== undefined) {
        prescription.medicines = normalizeMedicines(data.medicines);
    }

    if (data.diagnosis !== undefined) prescription.diagnosis = data.diagnosis;
    if (data.advice !== undefined) prescription.advice = data.advice;
    if (data.labTests !== undefined) prescription.labTests = data.labTests;
    if (data.followUpDate !== undefined) prescription.followUpDate = data.followUpDate || null;
    if (data.notes !== undefined) prescription.notes = data.notes;

    await prescription.save();

    return populatePrescription(
        Prescription.findById(id)
    );
};

/* Finalize */
const finalizePrescription = async (id) => {
    const prescription = await Prescription.findById(id);

    if (!prescription) {
        throw new Error("Prescription not found");
    }

    if (prescription.status === "FINALIZED") {
        return prescription;
    }

    if (!prescription.medicines?.length) {
        throw new Error("Add at least one prescription item");
    }

    prescription.status = "FINALIZED";
    prescription.finalizedAt = new Date();

    await prescription.save();

    return populatePrescription(
        Prescription.findById(id)
    );
};

/* Delete */
const deletePrescription = async (id) => {
    const prescription = await Prescription.findById(id);

    if (!prescription) {
        throw new Error("Prescription not found");
    }

    if (prescription.status === "FINALIZED") {
        throw new Error("Finalized prescriptions cannot be deleted");
    }

    await Prescription.findByIdAndDelete(id);

    return true;
};

export default {
    createPrescription,
    getPrescriptions,
    getPatientPrescriptions,
    getPrescription,
    getPrescriptionByConsultation,
    updatePrescription,
    finalizePrescription,
    deletePrescription
};
