# PCOD / PCOS MACHINE LEARNING DATASETS

## 1. Primary Dataset (PCOS Focused)
For the MVP phase, the system will utilize the widely benchmarked public dataset for PCOS prediction.

**Source:** [PCOS Dataset (Kaggle) by Prasoon Kottarathil](https://www.kaggle.com/datasets/prasoonkottarathil/polycystic-ovary-syndrome-pcos)
**Total Patients:** 541
**Total Features:** 44 (We will use a curated subset based on our MVP PRD scope)

## 2. Secondary Dataset (PCOD & Menstrual Health Focused)
To specifically address PCOD (Polycystic Ovarian Disease) risk factors—which often present earlier and milder than full-blown PCOS—we will incorporate features from PCOD-specific datasets.

**Source:** [Menstrual Health and PCOD Risk Detection Dataset (Kaggle)](https://www.kaggle.com/datasets)
*Note: In machine learning contexts, PCOD and PCOS features overlap significantly (menstrual irregularity, weight gain, hormonal imbalance). The model will be trained to identify the broader spectrum of "PCOD/PCOS Risk" rather than differentiating the strict clinical subtypes, as early interventions are similar.*

## Feature Mapping (Dataset to PRD)

The dataset aligns perfectly with the MVP functional requirements:

### Demographics
- `Age (yrs)` -> Age
- `Weight (Kg)` -> Weight
- `Height(Cm)` -> Height
- `BMI` -> BMI

### Menstrual History
- `Cycle(R/I)` -> Regularity (Regular/Irregular)
- `Cycle length(days)` -> Cycle Length

### Clinical Symptoms
- `hair growth(Y/N)` -> Hirsutism proxy
- `Pimples(Y/N)` -> Acne
- `Hair loss(Y/N)` -> Alopecia

### Biochemical Labs
- `LH(mIU/mL)` -> LH
- `FSH(mIU/mL)` -> FSH
- `LH/FSH` -> LH/FSH ratio
- `Fast food (Y/N)` (Often used as a proxy for lifestyle factors)

### Ultrasound (Imaging)
- `Follicle No. (L)`
- `Follicle No. (R)`

## Data Preprocessing Strategy
1. **Handling Missing Values:** Median imputation for continuous variables (e.g., BMI, FSH), mode imputation for categorical (e.g., Acne).
2. **Feature Selection:** We will select the top ~10-15 most predictive features to minimize the clinical data entry burden while retaining high accuracy.
3. **Class Imbalance:** Use SMOTE (Synthetic Minority Over-sampling Technique) or class weighting in XGBoost if the positive/negative cases are imbalanced.

## Synthetic Data (Optional Bootstrapping)
If additional data is required to improve model robustness before clinical deployment, synthetic data generation (using tools like CTGAN) based on the statistical properties of the primary dataset can be evaluated.
