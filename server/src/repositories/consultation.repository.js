import Consultation from "../models/Consultation.js";

const create = (data) => Consultation.create(data);

const findAll = () =>
  Consultation.find()
    .populate("patient doctor appointment prescription")
    .sort({ createdAt: -1 });

const findById = (id) =>
  Consultation.findById(id).populate(
    "patient doctor appointment prescription"
  );

const update = (id, data) =>
  Consultation.findByIdAndUpdate(id, data, { new: true });

const remove = (id) =>
  Consultation.findByIdAndDelete(id);

const patientHistory = (patientId) =>
  Consultation.find({ patient: patientId }).sort({
    createdAt: -1,
  });

export default {
  create,
  findAll,
  findById,
  update,
  remove,
  patientHistory,
};