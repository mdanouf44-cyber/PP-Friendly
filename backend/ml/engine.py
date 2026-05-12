import os
import pickle
from typing import Any, Dict, List

import numpy as np
import pandas as pd


class PCOSModelEngine:
    def __init__(self):
        self.version = "v1.0-xgboost"
        current_dir = os.path.dirname(os.path.abspath(__file__))
        self.model_path = os.path.join(current_dir, "pcos_model.pkl")
        self.explainer_path = os.path.join(current_dir, "shap_explainer.pkl")
        self.model = None
        self.explainer = None
        self._load_artifacts()

    def _load_artifacts(self):
        """Load the trained model and SHAP explainer."""
        try:
            if os.path.exists(self.model_path):
                with open(self.model_path, "rb") as f:
                    self.model = pickle.load(f)

            if os.path.exists(self.explainer_path):
                with open(self.explainer_path, "rb") as f:
                    self.explainer = pickle.load(f)

            print(f"[OK] ML Engine loaded: {self.version}")
        except Exception as e:
            print(f"[ERROR] Error loading ML artifacts: {e}")

    def predict(self, features_dict: Dict[str, Any]) -> Dict[str, Any]:
        """
        Run inference and provide SHAP-based explanations.
        """
        if self.model is None or self.explainer is None:
            return {
                "score": 0.0,
                "level": "Unknown (Model Load Error)",
                "top_factors": [],
                "recommendation": "System error: ML model not loaded.",
            }

        bmi = features_dict["weight"] / ((features_dict["height"] / 100) ** 2)

        input_data = pd.DataFrame(
            [
                {
                    "age": features_dict["age"],
                    "height": features_dict["height"],
                    "weight": features_dict["weight"],
                    "cycle_length": features_dict["cycle_length"],
                    "lh": features_dict["lh"],
                    "fsh": features_dict["fsh"],
                    "amh": features_dict.get("amh", 2.5),
                    "beta_hcg": features_dict.get("beta_hcg", 1.99),
                    "weight_gain": int(features_dict.get("weight_gain", 0)),
                    "hirsutism_score": features_dict["hirsutism_score"],
                    "skin_darkening": int(features_dict.get("skin_darkening", 0)),
                    "acne": int(features_dict["acne"]),
                    "alopecia": int(features_dict["alopecia"]),
                    "follicle_no_l": features_dict.get("follicle_no_l", 6),
                    "follicle_no_r": features_dict.get("follicle_no_r", 6),
                    "is_regular_cycle": int(features_dict["is_regular_cycle"]),
                    "bmi": bmi,
                }
            ]
        )

        risk_score = float(self.model.predict_proba(input_data)[0][1])
        shap_values = self.explainer.shap_values(input_data)

        feature_names = input_data.columns.tolist()
        impacts = shap_values[0]

        factors = []
        for name, impact in zip(feature_names, impacts):
            factors.append(
                {
                    "feature": name.replace("_", " ").title(),
                    "impact": float(impact),
                    "description": self._get_feature_description(name, features_dict),
                }
            )

        top_factors = sorted(
            factors, key=lambda x: abs(x["impact"]), reverse=True
        )[:3]

        level = "Low"
        if risk_score > 0.4:
            level = "Moderate"
        if risk_score > 0.7:
            level = "High"

        recommendation = "Maintain a healthy lifestyle and monitor symptoms."
        if level == "High":
            recommendation = (
                "Clinical results strongly suggest PCOS. Consultation with an "
                "endocrinologist and pelvic ultrasound is recommended."
            )
        elif level == "Moderate":
            recommendation = (
                "Moderate risk markers detected. Lifestyle adjustments and "
                "follow-up lab tests in 3 months are advised."
            )

        return {
            "score": round(risk_score, 2),
            "level": level,
            "top_factors": top_factors,
            "recommendation": recommendation,
        }

    def _get_feature_description(
        self, feature_name: str, values: Dict[str, Any]
    ) -> str:
        descriptions = {
            "age": "Age influences metabolic and hormonal baseline.",
            "cycle_length": "Delayed cycles are a primary indicator of ovulatory dysfunction.",
            "lh": "Elevated Luteinizing Hormone (LH) indicates hormonal imbalance.",
            "fsh": "Follicle-Stimulating Hormone levels relative to LH are critical.",
            "hirsutism_score": "Clinical signs of androgen excess (excess hair growth).",
            "bmi": "Hyperinsulinemia associated with higher BMI aggravates PCOS symptoms.",
            "is_regular_cycle": "Irregular menstruation is a major diagnostic criterion.",
            "acne": "Clinical sign of hyperandrogenism.",
            "alopecia": "Androgen-related hair thinning.",
        }
        return descriptions.get(
            feature_name, f"Clinical contribution of {feature_name}."
        )


engine = PCOSModelEngine()
