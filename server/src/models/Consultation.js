
import mongoose from "mongoose";

const consultationSchema = new mongoose.Schema(
    {
        /* ==========================================
           CONSULTATION IDENTITY
        ========================================== */

        consultationNumber: {
            type: String,
            unique: true,
            required: true,
            trim: true
        },

        consultationCount: {
            type: Number,
            required: true
        },

        appointment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Appointment",
            required: true
        },

        patient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Patient",
            required: true
        },

        doctor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Doctor",
            required: true
        },

        consultationDate: {
            type: Date,
            default: Date.now
        },

        /* ==========================================
           VITALS
        ========================================== */

        vitals: {
            height: {
                type: Number,
                default: null
            },

            weight: {
                type: Number,
                default: null
            },

            bmi: {
                type: Number,
                default: null
            },

            temperature: {
                type: Number,
                default: null
            },

            pulse: {
                type: Number,
                default: null
            },

            respiration: {
                type: Number,
                default: null
            },

            bloodPressure: {
                type: String,
                default: ""
            },

            spo2: {
                type: Number,
                default: null
            }
        },

        /* ==========================================
           1. CHIEF COMPLAINTS
        ========================================== */

        chiefComplaints: {
            complaint: {
                type: String,
                default: ""
            },

            duration: {
                type: String,
                default: ""
            },

            onset: {
                type: String,
                default: ""
            },

            diagnosisIfKnown: {
                type: String,
                default: ""
            },

            suspectedCausativeFactor: {
                type: String,
                default: ""
            }
        },

        /* ==========================================
           EXISTING CLINICAL INFORMATION
           
           Retained for compatibility with existing code.
        ========================================== */

        chiefComplaint: {
            type: String,
            default: ""
        },

        presentIllness: {
            type: String,
            default: ""
        },

        pastHistory: {
            type: String,
            default: ""
        },

        familyHistory: {
            type: String,
            default: ""
        },

        examination: {
            type: String,
            default: ""
        },

        diagnosis: {
            type: String,
            default: ""
        },

        notes: {
            type: String,
            default: ""
        },

        advice: {
            type: String,
            default: ""
        },

        /* ==========================================
           2. PATIENT'S WORDS & MIND METHOD
        ========================================== */

        patientMindMethod: {
            patientsOwnWords: {
                type: String,
                default: ""
            },

            observations: {
                type: String,
                default: ""
            },

            miasm: {
                type: String,
                default: ""
            },

            concern: {
                type: String,
                default: ""
            },

            ipr: {
                type: String,
                default: ""
            }
        },

        /* ==========================================
           3. CORE PSYCHOLOGICAL DIMENSIONS
        ========================================== */

        psychologicalDimensions: {
            reactionToDiseaseAndStress: {
                type: String,
                default: ""
            },

            sensitivityAndVulnerability: {
                type: String,
                default: ""
            },

            dominantDelusionsAlteredPerceptions: {
                type: String,
                default: ""
            },

            coreDesiresAndFears: {
                type: String,
                default: ""
            }
        },

        /* ==========================================
           4. PHYSICIAN'S BEHAVIORAL OBSERVATIONS
        ========================================== */

        behavioralObservations: {
            entryAndPosture: {
                type: String,
                default: ""
            },

            speechAndCommunication: {
                type: String,
                default: ""
            },

            attitudeTowardsDoctor: {
                type: String,
                default: ""
            }
        },

        /* ==========================================
           5. CONSTITUTIONAL GENERALS
        ========================================== */

        constitutionalGenerals: {
            thermal: {
                type: String,
                default: ""
            },

            thirst: {
                type: String,
                default: ""
            },

            appetite: {
                type: String,
                default: ""
            },

            dreams: {
                type: String,
                default: ""
            },

            energy: {
                type: String,
                default: ""
            },

            desire: {
                type: String,
                default: ""
            },

            aversion: {
                type: String,
                default: ""
            },

            sleep: {
                type: String,
                default: ""
            },

            eyes: {
                type: String,
                default: ""
            },

            ear: {
                type: String,
                default: ""
            },

            nose: {
                type: String,
                default: ""
            },

            tongue: {
                type: String,
                default: ""
            }
        },

        /* ==========================================
           6. RELEVANT HISTORY
        ========================================== */

        relevantHistory: {
            medicalSurgicalHistory: {
                type: String,
                default: ""
            },

            allergies: {
                type: String,
                default: ""
            },

            currentMedicinesAndTreatment: {
                type: String,
                default: ""
            },

            reportNotes: {
                type: String,
                default: ""
            }
        },

        /* ==========================================
           7. MIND RUBRICS
           Individual rubric observations recorded by the doctor.
        ========================================== */

        mindRubrics: [
            {
                rubricNumber: {
                    type: Number,
                    default: null
                },
                title: {
                    type: String,
                    default: "",
                    trim: true
                },
                category: {
                    type: String,
                    default: "",
                    trim: true
                },
                rubric: {
                    type: String,
                    default: "",
                    trim: true
                },
                subRubric: {
                    type: String,
                    default: "",
                    trim: true
                },
                patientsExpression: {
                    type: String,
                    default: ""
                },
                intensity: {
                    type: String,
                    enum: ["LOW", "MODERATE", "HIGH", ""],
                    default: ""
                },
                clinicalNotes: {
                    type: String,
                    default: ""
                },
                associatedRemedies: {
                    type: [String],
                    default: []
                }
            }
        ],

        /* ==========================================
           8. REMEDIES
           Separate entries allow multiple remedies and instructions.
        ========================================== */

        remedies: [
            {
                name: {
                    type: String,
                    default: "",
                    trim: true
                },
                potency: {
                    type: String,
                    default: "",
                    trim: true
                },
                dose: {
                    type: String,
                    default: ""
                },
                frequency: {
                    type: String,
                    default: ""
                },
                duration: {
                    type: String,
                    default: ""
                },
                reasonForSelection: {
                    type: String,
                    default: ""
                },
                instructions: {
                    type: String,
                    default: ""
                }
            }
        ],

        /* ==========================================
           9. MOTHER TINCTURES
           Kept separate from potentised remedies.
        ========================================== */

        motherTinctures: [
            {
                name: {
                    type: String,
                    default: "",
                    trim: true
                },
                dose: {
                    type: String,
                    default: ""
                },
                frequency: {
                    type: String,
                    default: ""
                },
                duration: {
                    type: String,
                    default: ""
                },
                reasonForSelection: {
                    type: String,
                    default: ""
                },
                instructions: {
                    type: String,
                    default: ""
                }
            }
        ],

        /* ==========================================
           10. REMEDY ANALYSIS & PLAN
           Legacy fields are retained for compatibility.
        ========================================== */

        remedyAnalysis: {
            /* --------------------------------------
               Remedy Differential Diagnosis
            -------------------------------------- */

            remedyDifferentialDiagnosis: {
                remedy1: {
                    type: String,
                    default: ""
                },

                remedy2: {
                    type: String,
                    default: ""
                },

                remedy3: {
                    type: String,
                    default: ""
                },

                remedy4: {
                    type: String,
                    default: ""
                }
            },

            /* --------------------------------------
               Selected Remedies
            -------------------------------------- */

            selectedRemedies: {
                dilution1: {
                    type: String,
                    default: ""
                },

                dilution2: {
                    type: String,
                    default: ""
                },

                motherTincture: {
                    type: String,
                    default: ""
                },

                others: {
                    type: String,
                    default: ""
                },

                potency: {
                    type: String,
                    default: ""
                }
            },

            /* --------------------------------------
               Doses
            -------------------------------------- */

            doses: {
                remedy1: {
                    type: String,
                    default: ""
                },

                remedy2: {
                    type: String,
                    default: ""
                },

                motherTincture: {
                    type: String,
                    default: ""
                }
            },

            /* --------------------------------------
               Frequency / Instructions
            -------------------------------------- */

            frequencyInstructions: {
                remedy1: {
                    type: String,
                    default: ""
                },

                remedy2: {
                    type: String,
                    default: ""
                },

                motherTincture: {
                    type: String,
                    default: ""
                }
            },

            /* --------------------------------------
               Clinical Reasoning
            -------------------------------------- */

            reasonForRemedySelection: {
                type: String,
                default: ""
            },

            /* --------------------------------------
               Follow-up
            -------------------------------------- */

            nextFollowUpDate: {
                type: Date,
                default: null
            }
        },

        /* ==========================================
           EXISTING FOLLOW-UP FIELD
        ========================================== */

        followUpDate: {
            type: Date,
            default: null
        },

        /* ==========================================
           STATUS
        ========================================== */

        status: {
            type: String,

            enum: [
                "DRAFT",
                "COMPLETED"
            ],

            default: "DRAFT"
        },

        completedAt: {
            type: Date,
            default: null
        },

        /* ==========================================
           ACTIVE
        ========================================== */

        isActive: {
            type: Boolean,
            default: true
        }
    },

    {
        timestamps: true
    }
);


/* ==========================================
   INDEXES
========================================== */

// Patient consultation numbering
consultationSchema.index({
    patient: 1,
    consultationCount: 1
});

// Patient consultation history
consultationSchema.index({
    patient: 1,
    createdAt: -1
});

// Doctor consultation history
consultationSchema.index({
    doctor: 1,
    createdAt: -1
});

// Appointment lookup
consultationSchema.index({
    appointment: 1
});


/* ==========================================
   MODEL
========================================== */

const Consultation =
    mongoose.models.Consultation ||
    mongoose.model(
        "Consultation",
        consultationSchema
    );

export default Consultation;
