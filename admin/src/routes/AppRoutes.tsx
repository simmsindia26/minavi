
import { BrowserRouter, Routes, Route } from "react-router-dom";

/* STAFF AUTH */
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import PrivateRoute from "./PrivateRoute";

/* STAFF LAYOUT */
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/dashboard/Dashboard";

/* STAFF PATIENTS */
import PatientList from "../pages/AdminPatients";
import AddPatient from "../pages/patients/AddPatient";
import PatientProfile from "../pages/patients/PatientProfile";
import PatientEdit from "../pages/patients/PatientEdit";
import MedicalHistory from "../pages/patients/MedicalHistory";

/* STAFF APPOINTMENTS */
import AppointmentList from "../pages/appointments/AppointmentList";
import AddAppointment from "../pages/appointments/AddAppointment";
import Payments from "../pages/dashboard/Payments";

/* STAFF CONSULTATIONS */
import Consultation from "../pages/consultations/Consultation";
import Prescriptions from "../pages/dashboard/Prescriptions";

/* STAFF DOCTORS */
import DoctorList from "../pages/doctors/DoctorList";
import AddDoctor from "../pages/doctors/AddDoctor";
import EditDoctor from "../pages/doctors/EditDoctor";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* STAFF / ADMIN PANEL */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          {/* Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Patients */}
          <Route
            path="patients"
            element={<PatientList />}
          />

          <Route
            path="patients/new"
            element={<AddPatient />}
          />

          <Route
            path="patients/:id"
            element={<PatientProfile />}
          />

          <Route
            path="patients/edit/:id"
            element={<PatientEdit />}
          />

          <Route
            path="patients/:id/medical-history"
            element={<MedicalHistory />}
          />

          {/* Payments */}
          <Route
            path="payments"
            element={<Payments />}
          />

          {/* Doctors */}
          <Route
            path="doctors"
            element={<DoctorList />}
          />

          <Route
            path="doctors/new"
            element={<AddDoctor />}
          />

          <Route
            path="doctors/:id/edit"
            element={<EditDoctor />}
          />

          {/* Appointments */}
          <Route
            path="appointments"
            element={<AppointmentList />}
          />

          <Route
            path="appointments/new"
            element={<AddAppointment />}
          />

          {/* Consultations */}
          <Route
            path="consultations"
            element={<Consultation />}
          />

          {/* Admin Prescriptions */}
          <Route
            path="prescriptions"
            element={<Prescriptions />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
