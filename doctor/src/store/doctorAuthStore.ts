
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
  login: (doctor: Doctor, token: string) => void;
  logout: () => void;
}

const getStoredDoctor = (): Doctor | null => {
  try {
    const stored = localStorage.getItem("doctor");
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const useDoctorAuthStore = create<DoctorAuthStore>((set) => ({
  doctor: getStoredDoctor(),
  token: localStorage.getItem("doctorToken"),

  login: (doctor, token) => {
    localStorage.setItem("doctor", JSON.stringify(doctor));
    localStorage.setItem("doctorToken", token);

    set({ doctor, token });
  },

  logout: () => {
    localStorage.removeItem("doctor");
    localStorage.removeItem("doctorToken");

    set({
      doctor: null,
      token: null,
    });
  },
}));

export default useDoctorAuthStore;
