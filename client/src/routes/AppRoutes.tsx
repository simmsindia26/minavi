
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import PatientLayout from "../layouts/PatientLayout";

// Authentication
import PatientLogin from "../pages/patients/Login";
import PatientRegister from "../pages/patients/Register";
import RegisterSuccess from "../pages/patients/RegisterSuccess";

// Patient Pages
import PatientDashboard from "../pages/patients/Dashboard";
import Home from "../pages/patients/Home";
import BookAppointment from "../pages/patients/BookAppointment";
import AppointmentPayment from "../pages/patients/AppointmentPayment";
import PatientAppointments from "../pages/patients/Appointments";
import PatientPrescriptions from "../pages/patients/Prescriptions";
import ChangePassword from "../pages/patients/ChangePassword";
import PatientProfilePage from "../pages/patients/Profile";
import Consultations from "../pages/patients/Consultations";
import Contact from "../pages/patients/Contact";
// Public Pages
import About from "../pages/patients/About";
import DoctorsAvailability from "../pages/patients/DoctorsAvailibility";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Public Pages */}
        <Route
          path="/home"
          element={<PatientLayout><Home /></PatientLayout>}
        />

        <Route
          path="/about"
          element={<PatientLayout><About /></PatientLayout>}
        />

        <Route
          path="/doctors-availability"
          element={
            <PatientLayout>
              <DoctorsAvailability />
            </PatientLayout>
          }
        />

        {/* Authentication */}
        <Route
          path="/login"
          element={<PatientLayout><PatientLogin /></PatientLayout>}
        />

        <Route
          path="/register"
          element={<PatientLayout><PatientRegister /></PatientLayout>}
        />
 <Route
          path="/contact"
          element={<PatientLayout><Contact /></PatientLayout>}
        />
        <Route
          path="/register-success"
          element={<PatientLayout><RegisterSuccess /></PatientLayout>}
        />

        {/* Patient Pages */}
        <Route
          path="/dashboard"
          element={<PatientLayout><PatientDashboard /></PatientLayout>}
        />

        <Route
          path="/profile"
          element={<PatientLayout><PatientProfilePage /></PatientLayout>}
        />

        <Route
          path="/book-appointment"
          element={<PatientLayout><BookAppointment /></PatientLayout>}
        />

        <Route
          path="/appointment-payment"
          element={<PatientLayout><AppointmentPayment /></PatientLayout>}
        />

        <Route
          path="/appointments"
          element={<PatientLayout><PatientAppointments /></PatientLayout>}
        />

        <Route
          path="/prescriptions"
          element={<PatientLayout><PatientPrescriptions /></PatientLayout>}
        />

        <Route
          path="/consultations"
          element={<PatientLayout><Consultations /></PatientLayout>}
        />

        <Route
          path="/change-password"
          element={<PatientLayout><ChangePassword /></PatientLayout>}
        />

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
