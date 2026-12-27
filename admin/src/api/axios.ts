import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5000/api"
});


/* =========================================================
   REQUEST INTERCEPTOR
========================================================= */

api.interceptors.request.use(

    (config) => {

        const url =
            config.url || "";

        const staffToken =
            localStorage.getItem("token");

        const patientToken =
            localStorage.getItem("patientToken");

        const doctorToken =
            localStorage.getItem("doctorToken");

        let token: string | null = null;


        /* =================================================
           PATIENT
        ================================================= */

        if (

            url === "/patient" ||

            url.startsWith("/patient/") ||

            url === "/patient-auth" ||

            url.startsWith("/patient-auth/")

        ) {

            token =
                patientToken;

        }


        /* =================================================
           DOCTOR
        ================================================= */

        else if (

            url === "/doctor" ||

            url.startsWith("/doctor/") ||

            url === "/doctor-auth" ||

            url.startsWith("/doctor-auth/") ||

            url.startsWith("/doctor-date-schedules")

        ) {

            token =
                doctorToken;

        }


        /* =================================================
           DOCTOR-SPECIFIC APIs
        ================================================= */

        else if (

            doctorToken &&

            (

                url.startsWith(
                    "/prescriptions/patient/"
                ) ||

                url.startsWith(
                    "/patients/"
                ) ||

                url.startsWith(
                    "/appointments/patient/"
                ) ||

                url.startsWith(
                    "/consultations/patient/"
                )

            )

        ) {

            token =
                doctorToken;

        }


        /* =================================================
           PRESCRIPTION PRINT
           
           IMPORTANT:
           
           This endpoint is used by BOTH:
           
           ADMIN
           DOCTOR
           
           Therefore we don't decide here based
           only on the URL.
        ================================================= */

        else if (

            url.match(
                /^\/prescriptions\/[^/]+\/print$/
            )

        ) {

            /*
             * If a doctor session exists, use doctor token.
             *
             * Otherwise use admin/staff token.
             *
             * This allows the exact same API to work
             * from both portals.
             */

            token =
                doctorToken ||
                staffToken;

        }


        /* =================================================
           ADMIN / STAFF
        ================================================= */

        else {

            token =
                staffToken;

        }


        /* =================================================
           AUTHORIZATION
        ================================================= */

        if (token) {

            config.headers =
                config.headers || {};

            config.headers.Authorization =
                `Bearer ${token}`;

        }


        /* =================================================
           DEBUG
        ================================================= */

        console.log(
            "================================="
        );

        console.log(
            "API REQUEST:",
            url
        );

        console.log(
            "STAFF TOKEN:",
            !!staffToken
        );

        console.log(
            "PATIENT TOKEN:",
            !!patientToken
        );

        console.log(
            "DOCTOR TOKEN:",
            !!doctorToken
        );

        console.log(
            "USING TOKEN:",
            !!token
        );

        console.log(
            "TOKEN TYPE:",

            token === doctorToken &&
            !!doctorToken

                ? "DOCTOR"

                : token === staffToken &&
                  !!staffToken

                    ? "ADMIN / STAFF"

                    : token === patientToken &&
                      !!patientToken

                        ? "PATIENT"

                        : "NONE"

        );

        console.log(
            "================================="
        );


        return config;

    },

    (error) => {

        return Promise.reject(
            error
        );

    }

);


/* =========================================================
   RESPONSE INTERCEPTOR
========================================================= */

api.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        console.error(
            "API ERROR:",
            error.config?.url,
            error.response?.status,
            error.response?.data
        );

        return Promise.reject(
            error
        );

    }

);


export default api;