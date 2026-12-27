import { Navigate } from "react-router-dom";

import useDoctorAuthStore from "../store/doctorAuthStore";

const DoctorPrivateRoute = ({

    children

}: any) => {

    const token = useDoctorAuthStore(

        state => state.token

    );

    if (!token) {

        return (

            <Navigate

                to="/doctor/login"

                replace

            />

        );

    }

    return children;

};

export default DoctorPrivateRoute;