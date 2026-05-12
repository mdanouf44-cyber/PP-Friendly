from ml.engine import engine
import json

# Sample clinical data matching our schema
test_data = {
    "age": 28,
    "height": 165.0,
    "weight": 70.0,
    "cycle_length": 35,
    "is_regular_cycle": False,
    "hirsutism_score": 12,
    "acne": True,
    "alopecia": False,
    "lh": 8.5,
    "fsh": 4.2,
    "total_testosterone": 65.0
}

print("🧪 Testing Real AI Prediction Engine...")
try:
    result = engine.predict(test_data)
    print("\n✅ Prediction Successful!")
    print(f"Risk Score: {result['score']}")
    print(f"Risk Level: {result['level']}")
    print("\nTop Contributing Factors:")
    for factor in result['top_factors']:
        print(f"- {factor['feature']}: Impact {factor['impact']:.4f}")
        print(f"  Description: {factor['description']}")
    print(f"\nRecommendation: {result['recommendation']}")
except Exception as e:
    print(f"\n❌ Prediction Failed: {e}")
