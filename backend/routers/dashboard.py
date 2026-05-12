from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
import models, database

router = APIRouter(
    prefix="/dashboard",
    tags=["dashboard"]
)

@router.get("/summary")
def get_summary(db: Session = Depends(database.get_db)):
    total_patients = db.query(models.Patient).count()
    total_predictions = db.query(models.Prediction).count()
    
    risk_distribution = db.query(
        models.Prediction.risk_level, 
        func.count(models.Prediction.id)
    ).group_by(models.Prediction.risk_level).all()
    
    return {
        "total_patients": total_patients,
        "total_assessments": total_predictions,
        "risk_distribution": {level: count for level, count in risk_distribution}
    }

@router.get("/history")
def get_history(db: Session = Depends(database.get_db)):
    # Simple join to get patient age with prediction
    results = db.query(
        models.Prediction, 
        models.Patient.age
    ).join(
        models.Patient, 
        models.Prediction.patient_id == models.Patient.id
    ).order_by(models.Prediction.created_at.desc()).limit(50).all()
    
    history = []
    for pred, age in results:
        history.append({
            "id": pred.id,
            "risk_score": pred.risk_score,
            "risk_level": pred.risk_level,
            "created_at": pred.created_at,
            "patient_age": age
        })
    
    return history
