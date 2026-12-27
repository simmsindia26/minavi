export interface Patient {

    _id: string;

    patientId: string;

    firstName: string;

    lastName: string;

    age: number;

    gender: "Male" | "Female" | "Other";

    dob?: string;

    mobile: string;

    alternateMobile?: string;

    email?: string;

    bloodGroup?: string;

    occupation?: string;

    address?: string;

    city?: string;

    state?: string;

    pincode?: string;

    emergencyContactName?: string;

    emergencyContactNumber?: string;

    medicalHistory?: string;

    allergies?: string;

    isActive: boolean;

    createdAt: string;

    updatedAt: string;

}