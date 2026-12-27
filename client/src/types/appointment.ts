import type{ Patient } from "./patient";
import type{ User } from "./user";

export interface Appointment {

    _id: string;

    tokenNumber: number;

    patient: Patient;

    doctor: User;

    appointmentDate: string;

    appointmentTime: string;

    consultationType:
        | "CLINIC"
        | "ONLINE";

    status:
        | "Booked"
        | "Checked In"
        | "In Consultation"
        | "Completed"
        | "Cancelled";

    remarks?: string;

    createdAt: string;

    updatedAt: string;

}