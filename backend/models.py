from sqlalchemy import Boolean, Column, Float, Integer, String, DateTime
import uuid
import datetime
from database import Base


class Patient(Base):
    __tablename__ = "patients"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    age = Column(Integer)
    height = Column(Float)
    weight = Column(Float)
    bmi = Column(Float)
    cycle_length = Column(Integer)
    is_regular_cycle = Column(Boolean)
    hirsutism_score = Column(Integer)
    acne = Column(Boolean)
    alopecia = Column(Boolean)
    lh = Column(Float)
    fsh = Column(Float)
    total_testosterone = Column(Float)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    patient_id = Column(String, index=True)
    model_version = Column(String)
    risk_score = Column(Float)
    risk_level = Column(String)
    top_factors = Column(String)  # Stored as JSON string
    created_at = Column(DateTime, default=datetime.datetime.utcnow)


class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
