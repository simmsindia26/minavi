import type{ Appointment } from "./appointment";
import type{ Patient } from "./patient";
import type{ Prescription } from "./prescription";
import type{ User } from "./user";

export interface Vitals {

    bp: string;

    pulse: number;

    temperature: number;

    weight: number;

    height: number;

    spo2: number;

    respiration: number;

    sugar: string;

}

export interface Consultation {

    _id: string;

    consultationNo: string;

    patient: Patient;

    doctor: User;

    appointment: Appointment;

    vitals: Vitals;

    complaints: string[];

    diagnosis: string[];

    examination: string;

    advice: string;

    labTests: string[];

    prescription: Prescription;

    followUpDate: string;

    status:
        | "Completed"
        | "Referred";

    createdAt: string;

    updatedAt: string;

}