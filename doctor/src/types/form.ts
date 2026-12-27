import type{ Medicine } from "./prescription";
import type{ Vitals } from "./consultation";

export interface PatientForm {

    firstName: string;

    lastName: string;

    age: number;

    gender: string;

    mobile: string;

    bloodGroup?: string;

    address?: string;

}

export interface AppointmentForm {

    patient: string;

    doctor: string;

    appointmentDate: string;

    appointmentTime: string;

    consultationType: string;

}

export interface ConsultationForm {

    appointment: string;

    patient: string;

    doctor: string;

    consultationType: string;

    vitals: Vitals;

    complaints: string[];

    diagnosis: string[];

    examination: string;

    advice: string;

    labTests: string[];

    medicines: Medicine[];

    followUpDate: string;

}

export interface LoginForm {

    email: string;

    password: string;

}