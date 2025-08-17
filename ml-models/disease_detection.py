import tensorflow as tf
from tensorflow import keras
import numpy as np
import cv2
from PIL import Image
import os

class PlantDiseaseDetector:
    def __init__(self):
        self.model = None
        self.class_names = [
            'Healthy',
            'Bacterial_Blight',
            'Brown_Spot',
            'Leaf_Blast',
            'Powdery_Mildew',
            'Rust'
        ]
        
    def create_sample_model(self):
        """Create a simple CNN model for demonstration"""
        model = keras.Sequential([
            keras.layers.Conv2D(32, (3, 3), activation='relu', input_shape=(224, 224, 3)),
            keras.layers.MaxPooling2D(2, 2),
            keras.layers.Conv2D(64, (3, 3), activation='relu'),
            keras.layers.MaxPooling2D(2, 2),
            keras.layers.Conv2D(128, (3, 3), activation='relu'),
            keras.layers.MaxPooling2D(2, 2),
            keras.layers.Flatten(),
            keras.layers.Dropout(0.5),
            keras.layers.Dense(512, activation='relu'),
            keras.layers.Dense(len(self.class_names), activation='softmax')
        ])
        
        model.compile(
            optimizer='adam',
            loss='sparse_categorical_crossentropy',
            metrics=['accuracy']
        )
        
        return model
    
    def preprocess_image(self, image_path):
        """Preprocess image for model prediction"""
        # Load and resize image
        image = cv2.imread(image_path)
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        image = cv2.resize(image, (224, 224))
        
        # Normalize pixel values
        image = image.astype('float32') / 255.0
        
        # Add batch dimension
        image = np.expand_dims(image, axis=0)
        
        return image
    
    def predict_disease(self, image_path):
        """Predict disease from plant image"""
        if self.model is None:
            print("Model not loaded. Creating sample model...")
            self.model = self.create_sample_model()
        
        # Preprocess image
        processed_image = self.preprocess_image(image_path)
        
        # Make prediction (simulate with random values for demo)
        # In real implementation, use: predictions = self.model.predict(processed_image)
        predictions = np.random.dirichlet(np.ones(len(self.class_names)), size=1)[0]
        
        # Get top prediction
        predicted_class_idx = np.argmax(predictions)
        confidence = predictions[predicted_class_idx]
        predicted_class = self.class_names[predicted_class_idx]
        
        # Treatment recommendations
        treatments = {
            'Healthy': 'No treatment needed. Continue regular care.',
            'Bacterial_Blight': 'Apply copper-based bactericide. Remove affected leaves.',
            'Brown_Spot': 'Use fungicide spray. Improve air circulation.',
            'Leaf_Blast': 'Apply systemic fungicide. Avoid overhead watering.',
            'Powdery_Mildew': 'Use sulfur-based fungicide. Reduce humidity.',
            'Rust': 'Apply rust-specific fungicide. Remove infected parts.'
        }
        
        return {
            'disease': predicted_class,
            'confidence': float(confidence),
            'treatment': treatments.get(predicted_class, 'Consult agricultural expert'),
            'all_predictions': {name: float(prob) for name, prob in zip(self.class_names, predictions)}
        }
    
    def save_model(self, filepath):
        """Save trained model"""
        if self.model:
            self.model.save(filepath)
            print(f"Model saved to {filepath}")
    
    def load_model(self, filepath):
        """Load pre-trained model"""
        if os.path.exists(filepath):
            self.model = keras.models.load_model(filepath)
            print(f"Model loaded from {filepath}")
        else:
            print(f"Model file {filepath} not found. Creating new model...")
            self.model = self.create_sample_model()

# Example usage
if __name__ == "__main__":
    detector = PlantDiseaseDetector()
    
    # Create and save sample model
    model = detector.create_sample_model()
    detector.model = model
    detector.save_model('plant_disease_model.h5')
    
    print("Disease detection model created and saved!")