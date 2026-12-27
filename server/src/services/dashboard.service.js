import repository from "../repositories/dashboard.repository.js";

const getDashboard = () => repository.getDashboard();

export default {
    getDashboard
};