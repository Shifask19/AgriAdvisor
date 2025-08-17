import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import joblib

def create_sample_data():
    """Create sample crop recommendation dataset"""
    np.random.seed(42)
    
    # Define crop characteristics
    crops = {
        'rice': {'N': [80, 120], 'P': [40, 60], 'K': [40, 60], 'temp': [20, 35], 'humidity': [80, 95], 'ph': [5.5, 7.0], 'rainfall': [1000, 2000]},
        'wheat': {'N': [50, 80], 'P': [30, 50], 'K': [30, 50], 'temp': [15, 25], 'humidity': [50, 70], 'ph': [6.0, 7.5], 'rainfall': [400, 800]},
        'cotton': {'N': [60, 100], 'P': [35, 55], 'K': [35, 55], 'temp': [21, 30], 'humidity': [60, 80], 'ph': [5.8, 8.0], 'rainfall': [500, 1000]},
        'sugarcane': {'N': [100, 150], 'P': [50, 80], 'K': [50, 80], 'temp': [20, 30], 'humidity': [75, 90], 'ph': [6.0, 7.5], 'rainfall': [1000, 1500]},
        'maize': {'N': [70, 110], 'P': [40, 70], 'K': [40, 70], 'temp': [21, 27], 'humidity': [60, 80], 'ph': [6.0, 7.5], 'rainfall': [500, 1000]}
    }
    
    data = []
    for crop, params in crops.items():
        for _ in range(200):  # 200 samples per crop
            sample = {
                'N': np.random.uniform(params['N'][0], params['N'][1]),
                'P': np.random.uniform(params['P'][0], params['P'][1]),
                'K': np.random.uniform(params['K'][0], params['K'][1]),
                'temperature': np.random.uniform(params['temp'][0], params['temp'][1]),
                'humidity': np.random.uniform(params['humidity'][0], params['humidity'][1]),
                'ph': np.random.uniform(params['ph'][0], params['ph'][1]),
                'rainfall': np.random.uniform(params['rainfall'][0], params['rainfall'][1]),
                'label': crop
            }
            data.append(sample)
    
    return pd.DataFrame(data)

def train_crop_model():
    """Train crop recommendation model"""
    print("Creating sample dataset...")
    df = create_sample_data()
    
    # Features and target
    features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
    X = df[features]
    y = df['label']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train model
    print("Training Random Forest model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model Accuracy: {accuracy:.2f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))
    
    # Save model
    joblib.dump(model, 'crop_recommendation_model.pkl')
    print("Model saved as 'crop_recommendation_model.pkl'")
    
    return model

if __name__ == "__main__":
    model = train_crop_model()