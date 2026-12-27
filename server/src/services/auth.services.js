import repository from "../repositories/user.repository.js";
import { generateToken } from "../utils/jwt.js";

const register = async (data) => {

    const exists = await repository.findByEmail(data.email);

    if (exists)
        throw new Error("Email already exists");

    const user = await repository.createUser(data);

    const token = generateToken(user);

    return {
        user,
        token
    };

};

const login = async (email, password) => {

    const user = await repository.findByEmail(email);

    if (!user)
        throw new Error("Invalid credentials");

    const match = await user.comparePassword(password);

    if (!match)
        throw new Error("Invalid credentials");

    const token = generateToken(user);

    return {
        user,
        token
    };

};

export default {
    register,
    login
};