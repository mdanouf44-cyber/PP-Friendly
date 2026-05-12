from pydantic import BaseModel
from typing import Optional, List


class ClinicalData(BaseModel):
    # Demographics
    age: int
    height: float
    weight: float

    # Menstrual
    cycle_length: int
    is_regular_cycle: bool

    # Symptoms
    hirsutism_score: int
    acne: bool
    alopecia: bool

    # Labs
    lh: float
    fsh: float
    total_testosterone: float

    # Optional Ultrasound
    pcom_flag: Optional[bool] = None
    ovarian_volume: Optional[float] = None


class ExplanationFactor(BaseModel):
    feature: str
    impact: float
    description: str


class PredictionResponse(BaseModel):
    prediction_id: str
    risk_score: float  # 0 to 1
    risk_level: str  # Low, Moderate, High
    top_factors: List[ExplanationFactor]
    recommendation: str
    model_version: str


class UserBase(BaseModel):
    email: str


class UserCreate(UserBase):
    password: str


class User(UserBase):
    id: str
    is_active: bool

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None
