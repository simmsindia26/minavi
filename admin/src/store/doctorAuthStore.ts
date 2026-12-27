import { create } from "zustand";

interface Doctor {

    _id: string;

    doctorId: string;

    firstName: string;

    lastName: string;

    department: string;

    specialization: string;

    consultationStatus: string;

    hasLogin: boolean;

    mustChangePassword: boolean;

}

interface DoctorAuthStore {

    doctor: Doctor | null;

    token: string | null;

    login: (

        doctor: Doctor,

        token: string

    ) => void;

    logout: () => void;

}

const useDoctorAuthStore = create<DoctorAuthStore>((set) => ({

    doctor: JSON.parse(

        localStorage.getItem("doctor") || "null"

    ),

    token:

        localStorage.getItem("doctorToken"),

    login: (

        doctor,

        token

    ) => {

        localStorage.setItem(

            "doctor",

            JSON.stringify(doctor)

        );

        localStorage.setItem(

            "doctorToken",

            token

        );

        set({

            doctor,

            token

        });

    },

    logout: () => {

        localStorage.removeItem(
            "doctor"
        );

        localStorage.removeItem(
            "doctorToken"
        );

        set({

            doctor: null,

            token: null

        });

    }

}));

export default useDoctorAuthStore;