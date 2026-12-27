
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

/* =========================================================
   REQUEST INTERCEPTOR
========================================================= */

api.interceptors.request.use(
  (config) => {
    const url = config.url || "";

    const staffToken = localStorage.getItem("token");
    const patientToken = localStorage.getItem("patientToken");
    const doctorToken = localStorage.getItem("doctorToken");

    let token: string | null = null;
    let tokenType = "NONE";

    /* =====================================================
       PATIENT APIs
    ===================================================== */

    const isPatientRoute =
      url === "/patient" ||
      url.startsWith("/patient/") ||
      url === "/patient-auth" ||
      url.startsWith("/patient-auth/");

    /* =====================================================
       DOCTOR APIs
    ===================================================== */

    const isDoctorRoute =
      url === "/doctor" ||
      url.startsWith("/doctor/") ||
      url === "/doctor-auth" ||
      url.startsWith("/doctor-auth/") ||
      url.startsWith("/doctor-schedules") ||
      url.startsWith("/doctor-date-schedules");

    /* =====================================================
       SHARED DOCTOR APIs
    ===================================================== */

    const isSharedDoctorRoute =
      url === "/patients" ||
      url.startsWith("/patients/") ||
      url.startsWith("/prescriptions/patient/") ||
      url.startsWith("/appointments/patient/") ||
      url.startsWith("/consultations/patient/");

    /* =====================================================
       TOKEN SELECTION
    ===================================================== */

    if (isPatientRoute) {
      token = patientToken;
      tokenType = "PATIENT";
    } else if (isDoctorRoute) {
      token = doctorToken;
      tokenType = "DOCTOR";
    } else if (isSharedDoctorRoute && doctorToken) {
      token = doctorToken;
      tokenType = "DOCTOR";
    } else if (/^\/prescriptions\/[^/]+\/print$/.test(url)) {
      if (doctorToken) {
        token = doctorToken;
        tokenType = "DOCTOR";
      } else {
        token = staffToken;
        tokenType = "ADMIN / STAFF";
      }
    } else {
      token = staffToken;
      tokenType = "ADMIN / STAFF";
    }

    /* =====================================================
       AUTHORIZATION HEADER
    ===================================================== */

    config.headers = config.headers || {};

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    /* =====================================================
       DEBUG LOGS
    ===================================================== */

    console.log("=================================");
    console.log("API REQUEST:", url);
    console.log("STAFF TOKEN:", !!staffToken);
    console.log("PATIENT TOKEN:", !!patientToken);
    console.log("DOCTOR TOKEN:", !!doctorToken);
    console.log("USING TOKEN:", !!token);
    console.log("TOKEN TYPE:", tokenType);
    console.log("=================================");

    return config;
  },

  (error) => Promise.reject(error)
);

/* =========================================================
   RESPONSE INTERCEPTOR
========================================================= */

api.interceptors.response.use(
  (response) => response,

  (error) => {
    console.error(
      "API ERROR:",
      error.config?.url,
      error.response?.status,
      error.response?.data
    );

    if (error.response?.status === 401) {
      console.error(
        "Authentication failed:",
        error.response?.data?.message ||
          "Invalid or expired authentication token."
      );
    }

    return Promise.reject(error);
  }
);

export default api;
