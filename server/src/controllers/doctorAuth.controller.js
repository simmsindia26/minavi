import doctorAuthService from "../services/doctorAuth.service.js";

export const login = async (

    req,

    res,

    next

) => {

    try {

        const result =
            await doctorAuthService.login(
                req.body
            );

        res.status(200).json({

            success: true,

            message: "Login Successful",

            data: result

        });

    }

    catch (err) {

        next(err);

    }

};

export const changePassword = async (

    req,

    res,

    next

) => {

    try {

        const doctor =
            await doctorAuthService.changePassword(

                req.doctor._id,

                req.body.currentPassword,

                req.body.password

            );

        res.status(200).json({

            success: true,

            message: "Password Changed Successfully",

            data: doctor

        });

    }

    catch (err) {

        next(err);

    }

};