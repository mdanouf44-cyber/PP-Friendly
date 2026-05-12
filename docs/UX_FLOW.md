# UI / UX DESIGN SPECIFICATION

## Design Principles
* Clinician-first
* Minimal cognitive load
* Progressive disclosure
* Explainability > aesthetics

## Screen Flow
1. **Login Screen:** Clean medical theme, Email/Password, Login CTA.
2. **Patient Info (Step 1):** Age, Height, Weight, Auto BMI calculation, Progress indicator.
3. **Symptoms & Labs (Step 2):** Cycle length input, Regular / Irregular toggle, Hirsutism slider (0–36), Acne / Alopecia checkboxes.
4. **Lab Values (Step 3):** LH, FSH, Testosterone. Optional fields clearly marked, tooltip with reference ranges.
5. **Ultrasound (Optional - Step 4):** PCOM Yes/No, Ovarian volume input, Skip option.
6. **Results Dashboard:** Risk gauge (Low/Medium/High), Probability percentage, Top 5 contributing factors, SHAP-style explanation, Clinical recommendations, Disclaimer banner.
