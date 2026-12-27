
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

/* DOCTOR AUTH */
import DoctorLogin from "../pages/doctors/Login";
import DoctorPrivateRoute from "./DoctorPrivateRoute";

/* DOCTOR LAYOUT */
import DoctorLayout from "../layouts/DoctorLayout";

/* DOCTOR DASHBOARD */
import DoctorDashboard from "../pages/doctors/Dashboard";

/* DOCTOR APPOINTMENTS */
import DoctorAppointments from "../pages/doctors/Appointments";
import AllAppointments from "../pages/doctors/AllAppointments";

/* DOCTOR PATIENTS */
import DoctorHistory from "../pages/doctors/History";
import DoctorPatientProfile from "../pages/doctors/PatientProfile";
import PatientList from "../pages/doctors/PatientList";
/* DOCTOR CONSULTATIONS */
import DoctorConsultation from "../pages/doctors/DoctorConsultation";

/* DOCTOR PROFILE */
import DoctorProfile from "../pages/doctors/Profile";
import DoctorChangePassword from "../pages/doctors/ChangePassword";

/* DOCTOR SCHEDULE */
import DoctorSchedule from "../pages/doctors/Shedule";
import DoctorDateSchedule from "../pages/doctors/DoctorDateSchedule";
import DoctorDateScheduled from "../pages/doctors/DoctorDateScheduled";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* DOCTOR LOGIN */}
        <Route
          path="/doctor/login"
          element={<DoctorLogin />}
        />

        {/* PROTECTED DOCTOR PORTAL */}
        <Route
          path="/doctor"
          element={
            <DoctorPrivateRoute>
              <DoctorLayout />
            </DoctorPrivateRoute>
          }
        >
          {/* Dashboard */}
          <Route
            index
            element={<Navigate to="/doctor/dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<DoctorDashboard />}
          />

          {/* Appointments */}
          <Route
            path="appointments"
            element={<DoctorAppointments />}
          />

          <Route
            path="appointments/all"
            element={<AllAppointments />}
          />

          {/* Patients */}
          <Route
            path="patients"
            element={<PatientList />}
          />

          <Route
            path="patient/:id"
            element={<DoctorPatientProfile />}
          />

          {/* Consultations */}
          <Route
            path="consultations/:id"
            element={<DoctorConsultation />}
          />

          {/* History */}
          <Route
            path="history"
            element={<DoctorHistory />}
          />

          {/* Schedule */}
          <Route
            path="schedule"
            element={<DoctorSchedule />}
          />

          <Route
            path="date-schedule"
            element={<DoctorDateScheduled />}
          />

          <Route
            path="date-schedule/:id"
            element={<DoctorDateSchedule />}
          />

          {/* Profile */}
          <Route
            path="profile"
            element={<DoctorProfile />}
          />

          {/* Change Password */}
          <Route
            path="change-password"
            element={<DoctorChangePassword />}
          />
        </Route>

        {/* UNKNOWN ROUTES */}
        <Route
          path="*"
          element={<Navigate to="/doctor/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
