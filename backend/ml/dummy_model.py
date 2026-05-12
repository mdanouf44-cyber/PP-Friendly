from typing import Dict, Any


class DummyModelPredictor:
    def __init__(self):
        self.version = "v0.1-dummy"

    def predict(self, features: Dict[str, Any]) -> Dict[str, Any]:
        """
        Mock prediction function. In a real scenario, this would load
        an XGBoost/LightGBM model and a SHAP explainer.
        """
        # Simple heuristic for dummy score
        risk_score = 0.1

        # Age > 30 increases risk slightly in this dummy logic
        if features.get('age', 0) > 30:
            risk_score += 0.2

        # High BMI
        if features.get('weight', 0) / \
                ((features.get('height', 1) / 100)**2) > 25:
            risk_score += 0.3

        # Irregular cycle
        if not features.get('is_regular_cycle', True):
            risk_score += 0.4

        # Clinical symptoms
        if features.get('hirsutism_score', 0) > 8:
            risk_score += 0.2

        # Cap at 0.99
        risk_score = min(0.99, risk_score)

        risk_level = "Low"
        if risk_score > 0.4:
            risk_level = "Moderate"
        if risk_score > 0.7:
            risk_level = "High"

        return {
            "score": round(risk_score, 2),
            "level": risk_level,
            "top_factors": [
                {
                    "feature": "Cycle Regularity",
                    "impact": 0.4,
                    "description": "Irregular cycles correlate with PCOS."},
                {
                    "feature": "BMI",
                    "impact": 0.3,
                    "description": "Higher BMI is a metabolic factor."},
                {
                    "feature": "Hirsutism",
                    "impact": 0.2,
                    "description": "Elevated clinical hair growth score."}],
            "recommendation": "Consult an endocrinologist." if risk_level == "High" else "Monitor cycle lengths."}


# Singleton instance
predictor = DummyModelPredictor()
