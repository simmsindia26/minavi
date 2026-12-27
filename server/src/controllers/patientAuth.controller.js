import patientAuthService from "../services/patientAuth.service.js";
import {
    successResponse,
    errorResponse
} from "../utils/response.js";

export const login = async (req, res) => {

    console.log("BODY:", req.body);

    try {

        const { patientId, password } = req.body;

        const result = await patientAuthService.login(
            patientId,
            password
        );

        successResponse(
            res,
            "Patient Login Successful",
            result
        );

    } catch (error) {

        console.error(error.message);

        errorResponse(
            res,
            error.message,
            401
        );

    }

};

export const changePassword = async (req, res) => {

    try {

        const result =
            await patientAuthService.changePassword(
                req.patient._id,
                req.body.oldPassword,
                req.body.newPassword
            );

        successResponse(
            res,
            "Password Changed",
            result
        );

    } catch (error) {

        errorResponse(
            res,
            error.message
        );

    }

};
export const register = async (req, res) => {

    try {

        const patient =
            await patientAuthService.register(
                req.body
            );

        successResponse(

            res,

            "Registration Successful",

            patient

        );

    }

    catch (error) {

        errorResponse(

            res,

            error.message,

            400

        );

    }

};