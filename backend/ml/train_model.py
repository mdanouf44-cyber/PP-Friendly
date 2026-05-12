import pandas as pd
import xgboost as xgb
import shap
import pickle
import os
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

def train_pcos_model(data_path: str):
    """
    Trains an XGBoost model for PCOS detection using the provided Excel dataset.
    """
    print(f"🚀 Loading clinical data from {data_path}...")
    
    # Load the specific sheet 'Full_new'
    df = pd.read_excel(data_path, sheet_name='Full_new')
    
    # Clean column names (strip whitespace)
    df.columns = [c.strip() for c in df.columns]
    
    # 1. Feature Mapping to our ClinicalData schema
    # We map the columns found in 'Full_new'
    mapping = {
        'Age (yrs)': 'age',
        'Height(Cm)': 'height',
        'Weight (Kg)': 'weight',
        'Cycle length(days)': 'cycle_length',
        'LH(mIU/mL)': 'lh',
        'FSH(mIU/mL)': 'fsh',
        'AMH(ng/mL)': 'amh',
        '  I   beta-HCG(mIU/mL)': 'beta_hcg',
        'Weight gain(Y/N)': 'weight_gain',
        'hair growth(Y/N)': 'hirsutism_score',
        'Skin darkening (Y/N)': 'skin_darkening',
        'Hair loss(Y/N)': 'alopecia',
        'Pimples(Y/N)': 'acne',
        'Follicle No. (L)': 'follicle_no_l',
        'Follicle No. (R)': 'follicle_no_r',
        'PCOS (Y/N)': 'target'
    }
    
    # Drop rows with missing values in key columns
    df = df.dropna(subset=['Age (yrs)', 'PCOS (Y/N)'])
    
    # Prepare features
    X = pd.DataFrame()
    X['age'] = df['Age (yrs)']
    X['height'] = df['Height(Cm)']
    X['weight'] = df['Weight (Kg)']
    X['cycle_length'] = df['Cycle length(days)']
    X['lh'] = pd.to_numeric(df['LH(mIU/mL)'], errors='coerce')
    X['fsh'] = pd.to_numeric(df['FSH(mIU/mL)'], errors='coerce')
    X['amh'] = pd.to_numeric(df['AMH(ng/mL)'], errors='coerce')
    X['beta_hcg'] = pd.to_numeric(df['I   beta-HCG(mIU/mL)'], errors='coerce')
    X['weight_gain'] = df['Weight gain(Y/N)'].astype(int)
    X['hirsutism_score'] = df['hair growth(Y/N)'].map({1: 10, 0: 2}).fillna(2)
    X['skin_darkening'] = df['Skin darkening (Y/N)'].astype(int)
    X['acne'] = df['Pimples(Y/N)'].astype(int)
    X['alopecia'] = df['Hair loss(Y/N)'].astype(int)
    X['follicle_no_l'] = pd.to_numeric(df['Follicle No. (L)'], errors='coerce')
    X['follicle_no_r'] = pd.to_numeric(df['Follicle No. (R)'], errors='coerce')
    X['is_regular_cycle'] = df['Cycle(R/I)'].map({2: 1, 4: 0, 5: 0}).fillna(0)
    
    # Calculate BMI
    X['bmi'] = X['weight'] / ((X['height'] / 100) ** 2)
    
    y = df['PCOS (Y/N)']
    
    # Drop any NaNs introduced by numeric conversion
    X = X.fillna(X.median())
    
    print(f"📊 Dataset size: {len(X)} records")
    print(f"Features used: {list(X.columns)}")

    # 2. Train/Test Split
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # 3. Model Training
    print("🧠 Training XGBoost Classifier...")
    model = xgb.XGBClassifier(
        n_estimators=100,
        max_depth=4,
        learning_rate=0.05,
        subsample=0.8,
        random_state=42
    )
    model.fit(X_train, y_train)
    
    # 4. Evaluation
    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)
    print(f"✅ Training Complete. Accuracy: {acc:.2%}")
    print(classification_report(y_test, y_pred))
    
    # 5. Save Model and Explainer
    ml_dir = 'backend/ml'
    os.makedirs(ml_dir, exist_ok=True)
    
    model_path = os.path.join(ml_dir, 'pcos_model.pkl')
    with open(model_path, 'wb') as f:
        pickle.dump(model, f)
    
    # Save SHAP Explainer for real-time explanations
    explainer = shap.TreeExplainer(model)
    explainer_path = os.path.join(ml_dir, 'shap_explainer.pkl')
    with open(explainer_path, 'wb') as f:
        pickle.dump(explainer, f)
        
    print(f"💾 Artifacts saved: {model_path}, {explainer_path}")

if __name__ == "__main__":
    dataset_path = 'backend/ml/PCOS/PCOS_data_without_infertility.xlsx'
    train_pcos_model(dataset_path)
