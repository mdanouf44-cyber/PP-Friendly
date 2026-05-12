# ML DESIGN DOCUMENT

## Feature Groups
* Demographic
* Menstrual
* Clinical
* Biochemical
* Imaging (future)

## Model Strategy
* Primary: XGBoost
* Backup: LightGBM

## Training Pipeline
* Data validation
* Feature engineering
* Cross-validation
* Calibration

## Explainability
* SHAP global
* SHAP local (per patient)

## Model Governance
* Versioning
* Performance logging
* Drift monitoring
