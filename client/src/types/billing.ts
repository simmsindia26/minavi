import type{ Consultation } from "./consultation";
import type{ Patient } from "./patient";

export interface Billing {

    _id: string;

    billNo: string;

    patient: Patient;

    consultation: Consultation;

    consultationFee: number;

    otherCharges: number;

    discount: number;

    total: number;

    paymentMethod:
        | "Cash"
        | "UPI"
        | "Card"
        | "Net Banking";

    paymentStatus:
        | "Paid"
        | "Pending";

    remarks?: string;

    createdAt: string;

}