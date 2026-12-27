import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const PatientPrivateRoute = ({ children }: Props) => {

    const token = localStorage.getItem("patientToken");

    if (!token) {

        return <Navigate to="/patient/login" replace />;

    }

    return <>{children}</>;

};

export default PatientPrivateRoute;