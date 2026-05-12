# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Problem Statement
PCOD/PCOS diagnosis is currently time-consuming, inconsistent across clinicians, highly dependent on experience, and poorly standardized in early stages. There is no unified, explainable system that combines symptoms + lab values + ultrasound findings into a structured, probabilistic decision-support output.

## Product Objective
Build a clinician-facing decision support platform that:
* Assesses PCOD/PCOS risk probabilistically
* Explains *why* the risk is high or low
* Guides next clinical steps
* Does not replace medical judgment

## Goals & Success Metrics
**Primary Goals**
* Early PCOS risk identification
* Standardized clinical assessment
* Explainable AI outputs

**Success Metrics**
* Sensitivity >= 85% (screening use)
* ROC-AUC >= 0.85
* Clinician satisfaction score >= 8/10
* < 2s prediction latency

## Target Users
| User Type | Usage |
|-----------|-------|
| Gynecologists | OPD risk assessment |
| Diagnostic Labs | Report enrichment |
| Junior Doctors | Decision support |
| Hospitals | Standardized workflows |

## Scope
**In-Scope (MVP)**
* Patient data entry (step-wise)
* PCOS risk prediction (probability-based)
* Explainability (feature contribution)
* Clinical recommendation engine
* Prediction audit logs

**Out-of-Scope (MVP)**
* Automated treatment plans
* Patient self-diagnosis
* Insurance integration
* Real-time EMR sync (Phase 2)
