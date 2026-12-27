
import prescriptionService from "../services/prescription.service.js";
import Prescription from "../models/Prescription.js";

/* =========================================================
   CREATE PRESCRIPTION
   POST /api/prescriptions
========================================================= */

export const createPrescription = async (req, res, next) => {
    try {
        const { consultationId, doctorId, ...data } = req.body;

        console.log("\n========== CREATE PRESCRIPTION ==========");
        console.log("Consultation ID:", consultationId);
        console.log("Doctor ID:", doctorId);

        const result = await prescriptionService.createPrescription(
            consultationId,
            doctorId,
            data
        );

        console.log("Prescription created:", result?.prescriptionNo);
        console.log("========================================\n");

        return res.status(201).json({
            success: true,
            message: "Prescription created successfully",
            data: result
        });

    } catch (error) {
        console.error("CREATE PRESCRIPTION ERROR:", error);
        next(error);
    }
};


/* =========================================================
   GET ALL PRESCRIPTIONS
   GET /api/prescriptions

   ADMIN / STAFF / DOCTOR
========================================================= */

export const getPrescriptions = async (req, res, next) => {
    try {
        console.log("\n========== GET PRESCRIPTIONS ==========");

        // Database diagnostics
        console.log("Database Name:", Prescription.db.name);
        console.log("Collection Name:", Prescription.collection.name);
        console.log("Database State:", Prescription.db.readyState);

        // Count all records directly from MongoDB
        const totalCount = await Prescription.countDocuments();

        console.log("Total Documents in DB:", totalCount);

        // Fetch populated prescriptions
        const result = await prescriptionService.getPrescriptions();

        console.log("Fetched Prescriptions:", result.length);

        if (result.length > 0) {
            console.log(
                "First Prescription:",
                JSON.stringify(result[0], null, 2)
            );
        } else {
            console.log("No prescription records found.");
        }

        console.log("======================================\n");

        return res.status(200).json({
            success: true,
            count: result.length,
            data: result
        });

    } catch (error) {
        console.error("GET PRESCRIPTIONS ERROR:", error);
        next(error);
    }
};


/* =========================================================
   GET PATIENT PRESCRIPTIONS
   GET /api/prescriptions/patient/:patientId
========================================================= */

export const getPatientPrescriptions = async (req, res, next) => {
    try {
        const { patientId } = req.params;

        console.log("Fetching prescriptions for patient:", patientId);

        const result =
            await prescriptionService.getPatientPrescriptions(patientId);

        return res.status(200).json({
            success: true,
            count: result.length,
            data: result
        });

    } catch (error) {
        console.error("GET PATIENT PRESCRIPTIONS ERROR:", error);
        next(error);
    }
};


/* =========================================================
   GET SINGLE PRESCRIPTION
   GET /api/prescriptions/:id
========================================================= */

export const getPrescription = async (req, res, next) => {
    try {
        const result = await prescriptionService.getPrescription(
            req.params.id
        );

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Prescription not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error("GET SINGLE PRESCRIPTION ERROR:", error);
        next(error);
    }
};


/* =========================================================
   UPDATE PRESCRIPTION
   PUT /api/prescriptions/:id
========================================================= */

export const updatePrescription = async (req, res, next) => {
    try {
        const result = await prescriptionService.updatePrescription(
            req.params.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Prescription updated successfully",
            data: result
        });

    } catch (error) {
        console.error("UPDATE PRESCRIPTION ERROR:", error);
        next(error);
    }
};


/* =========================================================
   DELETE PRESCRIPTION
   DELETE /api/prescriptions/:id
========================================================= */

export const deletePrescription = async (req, res, next) => {
    try {
        await prescriptionService.deletePrescription(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Prescription deleted successfully"
        });

    } catch (error) {
        console.error("DELETE PRESCRIPTION ERROR:", error);
        next(error);
    }
};


/* =========================================================
   PRINT PRESCRIPTION
   GET /api/prescriptions/:id/print
========================================================= */

export const printPrescription = async (req, res, next) => {
    try {
        const prescription = await Prescription.findById(req.params.id)
            .populate(
                "patient",
                `
                    patientId
                    firstName
                    lastName
                    mobile
                    gender
                    age
                `
            )
            .populate(
                "doctor",
                `
                    doctorId
                    firstName
                    lastName
                    qualification
                    specialization
                    department
                    registrationNumber
                    consultationFee
                    followUpFee
                `
            );

        if (!prescription) {
            return res.status(404).json({
                success: false,
                message: "Prescription not found"
            });
        }

        if (!prescription.doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        if (!prescription.patient) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        const doctorName = `Dr. ${
            prescription.doctor.firstName || ""
        } ${prescription.doctor.lastName || ""}`.trim();

        const patientName = `${
            prescription.patient.firstName || ""
        } ${prescription.patient.lastName || ""}`.trim();

        const medicines = Array.isArray(prescription.medicines)
            ? prescription.medicines
            : [];

        const remedies = medicines.filter(
            (item) => item.type !== "MOTHER_TINCTURE"
        );

        const motherTinctures = medicines.filter(
            (item) => item.type === "MOTHER_TINCTURE"
        );

        /* Escape HTML */
        const escapeHtml = (value) => {
            return String(value ?? "-").replace(
                /[&<>"']/g,
                (character) => ({
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                })[character]
            );
        };

        /* Create medicine rows */
        const createRows = (items, emptyMessage) => {
            if (!items.length) {
                return `
                    <tr>
                        <td colspan="6" class="empty">
                            ${emptyMessage}
                        </td>
                    </tr>
                `;
            }

            return items.map((item) => `
                <tr>
                    <td>${escapeHtml(
                        item.medicineName || item.name || item.medicine
                    )}</td>
                    <td>${escapeHtml(item.strength || "-")}</td>
                    <td>${escapeHtml(item.dosage || "-")}</td>
                    <td>${escapeHtml(item.frequency || "-")}</td>
                    <td>${escapeHtml(item.duration || "-")}</td>
                    <td>
                        ${escapeHtml(item.route || "-")}
                        ${
                            item.foodTiming
                                ? `<br><small>${escapeHtml(item.foodTiming)}</small>`
                                : ""
                        }
                        ${
                            item.instructions
                                ? `<br><small>${escapeHtml(item.instructions)}</small>`
                                : ""
                        }
                    </td>
                </tr>
            `).join("");
        };

        const prescriptionDate = prescription.createdAt
            ? new Date(prescription.createdAt).toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            )
            : "-";

        const diagnosis = Array.isArray(prescription.diagnosis)
            ? prescription.diagnosis
            : [];

        const labTests = Array.isArray(prescription.labTests)
            ? prescription.labTests
            : [];

        /* Prescription HTML */
        const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>
        Prescription - ${escapeHtml(
            prescription.prescriptionNo || prescription._id
        )}
    </title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, Helvetica, sans-serif;
            margin: 0;
            padding: 40px;
            color: #1e293b;
            background: #fff;
        }

        .container {
            max-width: 1000px;
            margin: 0 auto;
        }

        .print-button {
            margin-bottom: 25px;
            padding: 11px 22px;
            border: none;
            border-radius: 8px;
            background: #0f766e;
            color: #fff;
            cursor: pointer;
            font-size: 14px;
            font-weight: 600;
        }

        .header {
            border-bottom: 2px solid #0f766e;
            padding-bottom: 20px;
            margin-bottom: 25px;
        }

        .doctor {
            font-size: 26px;
            font-weight: bold;
            color: #0f766e;
        }

        .specialization {
            margin-top: 6px;
            font-size: 16px;
            color: #475569;
        }

        .qualification,
        .registration {
            margin-top: 5px;
            color: #64748b;
            font-size: 13px;
        }

        .patient {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 18px;
            padding: 20px;
            background: #f0fdfa;
            border: 1px solid #ccfbf1;
            border-radius: 10px;
            margin-bottom: 30px;
        }

        .label {
            color: #64748b;
            font-size: 12px;
            margin-bottom: 5px;
        }

        .value {
            font-weight: 600;
            color: #0f172a;
        }

        h2 {
            margin: 28px 0 14px;
            font-size: 18px;
            color: #0f766e;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        th, td {
            border: 1px solid #e2e8f0;
            padding: 11px;
            text-align: left;
            vertical-align: top;
            font-size: 13px;
        }

        th {
            background: #f0fdfa;
            color: #115e59;
            font-weight: 700;
        }

        .empty {
            text-align: center;
            padding: 20px;
            color: #64748b;
        }

        .info-box {
            padding: 15px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            margin-top: 15px;
            white-space: pre-wrap;
            line-height: 1.6;
        }

        .footer {
            margin-top: 55px;
            padding-top: 20px;
            border-top: 1px solid #e2e8f0;
        }

        .signature {
            margin-top: 45px;
        }

        @media (max-width: 600px) {
            body {
                padding: 15px;
            }

            .patient {
                grid-template-columns: 1fr;
            }

            table {
                min-width: 700px;
            }

            .table-wrapper {
                overflow-x: auto;
            }
        }

        @media print {
            body {
                padding: 15px;
            }

            .print-button {
                display: none;
            }

            .container {
                max-width: 100%;
            }

            .table-wrapper {
                overflow: visible;
            }
        }
    </style>
</head>

<body>
<div class="container">

    <button class="print-button" onclick="window.print()">
        Print Prescription
    </button>

    <div class="header">
        <div class="doctor">${escapeHtml(doctorName)}</div>

        <div class="specialization">
            ${escapeHtml(prescription.doctor.specialization || "")}
        </div>

        <div class="qualification">
            ${escapeHtml(prescription.doctor.qualification || "")}
        </div>

        <div class="registration">
            Registration No:
            ${escapeHtml(prescription.doctor.registrationNumber || "-")}
        </div>
    </div>

    <div class="patient">
        <div>
            <div class="label">Patient</div>
            <div class="value">${escapeHtml(patientName)}</div>
        </div>

        <div>
            <div class="label">Patient ID</div>
            <div class="value">
                ${escapeHtml(prescription.patient.patientId || "-")}
            </div>
        </div>

        <div>
            <div class="label">Prescription Date</div>
            <div class="value">${escapeHtml(prescriptionDate)}</div>
        </div>

        <div>
            <div class="label">Prescription No.</div>
            <div class="value">
                ${escapeHtml(prescription.prescriptionNo || "-")}
            </div>
        </div>
    </div>

    ${
        diagnosis.length
            ? `
                <h2>Diagnosis</h2>
                <div class="info-box">
                    ${diagnosis.map(escapeHtml).join("<br>")}
                </div>
            `
            : ""
    }

    <h2>Remedies</h2>

    <div class="table-wrapper">
        <table>
            <thead>
                <tr>
                    <th>Remedy</th>
                    <th>Strength / Potency</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Duration</th>
                    <th>Directions</th>
                </tr>
            </thead>
            <tbody>
                ${createRows(remedies, "No remedies prescribed")}
            </tbody>
        </table>
    </div>

    <h2>Mother Tincture (Q)</h2>

    <div class="table-wrapper">
        <table>
            <thead>
                <tr>
                    <th>Mother Tincture</th>
                    <th>Strength</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Duration</th>
                    <th>Directions</th>
                </tr>
            </thead>
            <tbody>
                ${createRows(
                    motherTinctures,
                    "No mother tinctures prescribed"
                )}
            </tbody>
        </table>
    </div>

    ${
        labTests.length
            ? `
                <h2>Recommended Lab Tests</h2>
                <div class="info-box">
                    ${labTests.map(escapeHtml).join("<br>")}
                </div>
            `
            : ""
    }

    ${
        prescription.advice
            ? `
                <h2>Advice</h2>
                <div class="info-box">
                    ${escapeHtml(prescription.advice)}
                </div>
            `
            : ""
    }

    ${
        prescription.notes
            ? `
                <h2>Notes</h2>
                <div class="info-box">
                    ${escapeHtml(prescription.notes)}
                </div>
            `
            : ""
    }

    <div class="footer">
        <div class="signature">
            <strong>${escapeHtml(doctorName)}</strong><br>
            ${escapeHtml(prescription.doctor.specialization || "")}
        </div>
    </div>

</div>
</body>
</html>
`;

        res.setHeader("Content-Type", "text/html; charset=utf-8");

        return res.send(html);

    } catch (error) {
        console.error("PRINT PRESCRIPTION ERROR:", error);
        next(error);
    }
};
