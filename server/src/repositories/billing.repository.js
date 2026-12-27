import Billing from "../models/Billing.js";

const create = (data) => Billing.create(data);

const findAll = () =>
  Billing.find()
    .populate("patient consultation appointment")
    .sort({ createdAt: -1 });

const findById = (id) =>
  Billing.findById(id).populate(
    "patient consultation appointment"
  );

const update = (id, data) =>
  Billing.findByIdAndUpdate(id, data, { new: true });

const remove = (id) =>
  Billing.findByIdAndDelete(id);

export default {
  create,
  findAll,
  findById,
  update,
  remove,
};