export interface Medicine {

    medicineName: string;

    strength: string;

    dosage: string;

    frequency: string;

    duration: string;

    route: string;

    foodTiming: string;

    instructions: string;

}

export interface Prescription {

    _id: string;

    prescriptionNo: string;

    diagnosis: string[];

    medicines: Medicine[];

    advice: string;

    labTests: string[];

    followUpDate: string;

    notes?: string;

    createdAt: string;

}