from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

import schemas
import models
from database import get_db
from ml.engine import engine as predictor

router = APIRouter(
    prefix="/predict",
    tags=["predict"]
)


@router.post("/", response_model=schemas.PredictionResponse)
def create_prediction(
        data: schemas.ClinicalData,
        db: Session = Depends(get_db)):
    # 1. Calculate BMI
    bmi = data.weight / ((data.height / 100) ** 2)

    # 2. Save Patient context
    db_patient = models.Patient(
        age=data.age,
        height=data.height,
        weight=data.weight,
        bmi=bmi,
        cycle_length=data.cycle_length,
        is_regular_cycle=data.is_regular_cycle,
        hirsutism_score=data.hirsutism_score,
        acne=data.acne,
        alopecia=data.alopecia,
        lh=data.lh,
        fsh=data.fsh,
        total_testosterone=data.total_testosterone
    )
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)

    # 3. Call ML Predictor
    features_dict = data.model_dump()
    prediction_result = predictor.predict(features_dict)

    # 4. Save Prediction Result
    db_prediction = models.Prediction(
        patient_id=db_patient.id,
        model_version=predictor.version,
        risk_score=prediction_result["score"],
        risk_level=prediction_result["level"],
        top_factors=json.dumps([f["feature"]
                               for f in prediction_result["top_factors"]])
    )
    db.add(db_prediction)
    db.commit()
    db.refresh(db_prediction)

    # 5. Return structured response
    return schemas.PredictionResponse(
        prediction_id=db_prediction.id,
        risk_score=prediction_result["score"],
        risk_level=prediction_result["level"],
        top_factors=[schemas.ExplanationFactor(
            **f) for f in prediction_result["top_factors"]],
        recommendation=prediction_result["recommendation"],
        model_version=predictor.version
    )


@router.get("/{prediction_id}", response_model=schemas.PredictionResponse)
def get_prediction_result(prediction_id: str, db: Session = Depends(get_db)):
    db_prediction = db.query(models.Prediction).filter(
        models.Prediction.id == prediction_id).first()
    if not db_prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")

    # Reconstruct top_factors with dummy impacts for visualization in historical view
    # In a real app, you'd store the impact scores too or re-run the explainer
    top_factors_list = json.loads(db_prediction.top_factors)
    explanation_factors = [
        schemas.ExplanationFactor(
            feature=f,
            impact=0.2,  # Standardized impact for historical visualization
            description=f"Clinical contribution of {f} recorded at assessment."
        ) for f in top_factors_list
    ]

    return schemas.PredictionResponse(
        prediction_id=db_prediction.id,
        risk_score=db_prediction.risk_score,
        risk_level=db_prediction.risk_level,
        top_factors=explanation_factors,
        recommendation=predictor.predict({})["recommendation"] if db_prediction.risk_level == "High" else "Monitor cycle lengths.",
        model_version=db_prediction.model_version
    )
