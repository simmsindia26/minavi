import repository from "../repositories/billing.repository.js";

const createBill = (data) => repository.create(data);

const getBills = () => repository.findAll();

const getBill = (id) => repository.findById(id);

const updateBill = (id, data) =>
  repository.update(id, data);

const deleteBill = (id) =>
  repository.remove(id);

export default {
  createBill,
  getBills,
  getBill,
  updateBill,
  deleteBill,
};