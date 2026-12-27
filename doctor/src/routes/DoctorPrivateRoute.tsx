
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import useDoctorAuthStore from "../store/doctorAuthStore";

interface DoctorPrivateRouteProps {
  children: ReactNode;
}

const DoctorPrivateRoute = ({
  children,
}: DoctorPrivateRouteProps) => {
  const token = useDoctorAuthStore((state) => state.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default DoctorPrivateRoute;
