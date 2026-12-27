export interface User {

    _id: string;

    name: string;

    email: string;

    phone?: string;

    role:
        | "ADMIN"
        | "DOCTOR"
        | "RECEPTIONIST";

    specialization?: string;

    isActive: boolean;

    createdAt: string;

    updatedAt: string;

}