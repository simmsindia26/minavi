import { create } from "zustand";

import type { Patient } from "../types/patient";

interface PatientAuthState {

    patient: Patient | null;

    token: string | null;

    login: (
        patient: Patient,
        token: string
    ) => void;

    logout: () => void;

}

const usePatientAuthStore = create<PatientAuthState>((set) => ({

    patient: (() => {

        const patient = localStorage.getItem("patient");

        return patient
            ? JSON.parse(patient)
            : null;

    })(),

    token: localStorage.getItem("patientToken"),

    login: (patient, token) => {

        localStorage.setItem(
            "patient",
            JSON.stringify(patient)
        );

        localStorage.setItem(
            "patientToken",
            token
        );

        set({
            patient,
            token
        });

    },

    logout: () => {

        localStorage.removeItem("patient");

        localStorage.removeItem("patientToken");

        set({

            patient: null,

            token: null

        });

    }

}));

export default usePatientAuthStore;