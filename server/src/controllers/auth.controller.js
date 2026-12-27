import authService from "../services/auth.services.js";
import {
    successResponse,
    errorResponse
} from "../utils/response.js";

export const register = async (req, res) => {

    try {

        const result = await authService.register(req.body);

        successResponse(res, "User Registered", result, 201);

    } catch (error) {

        errorResponse(res, error.message);

    }

};

export const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const result = await authService.login(email, password);

        successResponse(res, "Login Successful", result);

    } catch (error) {

        errorResponse(res, error.message, 401);

    }

};