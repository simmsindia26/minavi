import Prescription from "../models/Prescription.js";


const generatePrescriptionNo = async () => {

    const year =
        new Date()
            .getFullYear()
            .toString()
            .slice(-2);


    const count =
        await Prescription.countDocuments();


    const number =
        String(count + 1)
            .padStart(5, "0");


    return `RX-${year}-${number}`;

};


export default generatePrescriptionNo;