# SYSTEM ARCHITECTURE & TECH STACK

## System Architecture
```text
Frontend (React)
   ↓
FastAPI Backend
   ↓
ML Inference Engine
   ↓
PostgreSQL Database
```

## Tech Stack (Senior-Approved)
### Frontend
* **Framework:** React.js
* **Styling:** Tailwind CSS
* **Charts:** Recharts
* **State Management:** React Context

### Backend
* **Framework:** FastAPI (Python)
* **Auth:** JWT-based
* **Validation:** Pydantic
* **API Docs:** OpenAPI (Swagger)

### ML & AI Layer
* **Model:** XGBoost / LightGBM
* **Explainability:** SHAP
* **Pipeline:** Scikit-learn
* **Serialization:** Joblib

### Database
* **Primary DB:** PostgreSQL
* **Logs:** Prediction history table
* **ORM:** SQLAlchemy

### Deployment
* **Containerization:** Docker
* **Hosting:** AWS / GCP
* **CI/CD:** GitHub Actions

## Security & Compliance
* HTTPS only
* Encrypted storage
* No PHI in logs
* Access logs retained
