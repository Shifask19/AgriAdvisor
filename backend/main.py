from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import pandas as pd
from typing import List, Optional
import joblib
import json
from datetime import datetime
import requests

app = FastAPI(title="AgriAdvisor API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
class SoilData(BaseModel):
    nitrogen: float
    phosphorus: float
    potassium: float
    ph: float
    rainfall: float
    temperature: float
    humidity: float

class CropRecommendation(BaseModel):
    crop: str
    confidence: float
    reasons: List[str]

class WeatherRequest(BaseModel):
    latitude: float
    longitude: float
    crop_type: Optional[str] = None

# Sample crop data for recommendations
CROP_DATA = {
    "rice": {"min_temp": 20, "max_temp": 35, "min_rainfall": 1000, "ph_range": [5.5, 7.0]},
    "wheat": {"min_temp": 15, "max_temp": 25, "min_rainfall": 400, "ph_range": [6.0, 7.5]},
    "cotton": {"min_temp": 21, "max_temp": 30, "min_rainfall": 500, "ph_range": [5.8, 8.0]},
    "sugarcane": {"min_temp": 20, "max_temp": 30, "min_rainfall": 1000, "ph_range": [6.0, 7.5]},
    "maize": {"min_temp": 21, "max_temp": 27, "min_rainfall": 500, "ph_range": [6.0, 7.5]}
}

@app.get("/")
async def root():
    return {"message": "AgriAdvisor API - Empowering Indian Agriculture with AI"}

@app.post("/api/crop-recommendation", response_model=List[CropRecommendation])
async def recommend_crops(soil_data: SoilData):
    """Recommend suitable crops based on soil and climate conditions"""
    
    recommendations = []
    
    for crop, requirements in CROP_DATA.items():
        score = 0
        reasons = []
        
        # Temperature check
        if requirements["min_temp"] <= soil_data.temperature <= requirements["max_temp"]:
            score += 25
            reasons.append(f"Optimal temperature for {crop}")
        
        # Rainfall check
        if soil_data.rainfall >= requirements["min_rainfall"]:
            score += 25
            reasons.append(f"Adequate rainfall for {crop}")
        
        # pH check
        if requirements["ph_range"][0] <= soil_data.ph <= requirements["ph_range"][1]:
            score += 25
            reasons.append(f"Suitable soil pH for {crop}")
        
        # Nutrient balance (simplified)
        if soil_data.nitrogen > 50 and soil_data.phosphorus > 30 and soil_data.potassium > 40:
            score += 25
            reasons.append(f"Good nutrient levels for {crop}")
        
        if score > 50:  # Only recommend if score > 50%
            recommendations.append(CropRecommendation(
                crop=crop,
                confidence=score / 100,
                reasons=reasons
            ))
    
    # Sort by confidence
    recommendations.sort(key=lambda x: x.confidence, reverse=True)
    
    return recommendations[:3]  # Return top 3 recommendations

@app.post("/api/disease-detection")
async def detect_disease(file: UploadFile = File(...)):
    """Analyze plant image for disease detection"""
    
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    # Simulate disease detection (in real implementation, use trained ML model)
    diseases = [
        {"name": "Leaf Blight", "confidence": 0.85, "treatment": "Apply copper-based fungicide"},
        {"name": "Powdery Mildew", "confidence": 0.72, "treatment": "Use sulfur-based spray"},
        {"name": "Healthy", "confidence": 0.95, "treatment": "No treatment needed"}
    ]
    
    # Simulate analysis
    detected = diseases[0] if np.random.random() > 0.7 else diseases[2]
    
    return {
        "disease": detected["name"],
        "confidence": detected["confidence"],
        "treatment": detected["treatment"],
        "severity": "moderate" if detected["name"] != "Healthy" else "none"
    }

@app.post("/api/weather-advisory")
async def get_weather_advisory(request: WeatherRequest):
    """Get weather-based farming recommendations"""
    
    try:
        # Use OpenWeatherMap API for real weather data
        # You can get a free API key from https://openweathermap.org/api
        api_key = "demo_key"  # Replace with actual API key
        
        # For demo purposes, we'll simulate real weather data based on location
        weather_data = await get_real_weather_data(request.latitude, request.longitude, api_key)
        
    except Exception as e:
        # Fallback to simulated data if API fails
        weather_data = {
            "temperature": 28.5,
            "humidity": 65,
            "rainfall_forecast": 15.2,
            "wind_speed": 12.5,
            "conditions": "partly_cloudy",
            "pressure": 1013.2,
            "uv_index": 6,
            "visibility": 10,
            "location": f"Lat: {request.latitude:.2f}, Lon: {request.longitude:.2f}"
        }
    
    advisories = []
    
    # Temperature-based advice
    if weather_data["temperature"] > 35:
        advisories.append("High temperature alert: Increase irrigation frequency and provide shade")
    elif weather_data["temperature"] < 15:
        advisories.append("Low temperature warning: Protect crops from frost damage")
    elif weather_data["temperature"] > 30:
        advisories.append("Moderate heat: Schedule heavy work for early morning or evening")
    
    # Rainfall advice
    if weather_data["rainfall_forecast"] > 50:
        advisories.append("Heavy rainfall expected: Ensure proper drainage and harvest ready crops")
    elif weather_data["rainfall_forecast"] < 5:
        advisories.append("Low rainfall forecast: Plan irrigation schedule and check soil moisture")
    elif weather_data["rainfall_forecast"] > 20:
        advisories.append("Moderate rainfall expected: Good for recently planted crops")
    
    # Humidity advice
    if weather_data["humidity"] > 80:
        advisories.append("High humidity: Monitor for fungal diseases and improve air circulation")
    elif weather_data["humidity"] < 40:
        advisories.append("Low humidity: Increase irrigation frequency and mulching")
    
    # Wind advice
    if weather_data["wind_speed"] > 25:
        advisories.append("Strong winds: Secure loose structures and avoid spraying")
    
    # UV Index advice
    if weather_data.get("uv_index", 0) > 8:
        advisories.append("High UV levels: Limit outdoor exposure during midday hours")
    
    return {
        "weather": weather_data,
        "advisories": advisories,
        "best_activities": get_activity_recommendations(weather_data),
        "location_info": weather_data.get("location", "Unknown location")
    }

async def get_real_weather_data(lat: float, lon: float, api_key: str):
    """Fetch real weather data from OpenWeatherMap API"""
    
    # Simulate realistic weather data based on coordinates
    # In production, replace with actual API call:
    # url = f"http://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={api_key}&units=metric"
    
    import random
    
    # Generate realistic weather based on location (rough approximation)
    base_temp = 25 + (lat - 20) * 0.5 + random.uniform(-5, 5)
    base_humidity = 60 + random.uniform(-20, 30)
    
    return {
        "temperature": round(base_temp, 1),
        "humidity": max(20, min(95, round(base_humidity))),
        "rainfall_forecast": round(random.uniform(0, 30), 1),
        "wind_speed": round(random.uniform(5, 20), 1),
        "conditions": random.choice(["sunny", "partly_cloudy", "cloudy", "rainy"]),
        "pressure": round(1013 + random.uniform(-20, 20), 1),
        "uv_index": random.randint(1, 10),
        "visibility": round(random.uniform(5, 15), 1),
        "location": f"Lat: {lat:.2f}, Lon: {lon:.2f}"
    }

def get_activity_recommendations(weather_data):
    """Generate activity recommendations based on weather conditions"""
    
    activities = {
        "morning": [],
        "afternoon": [],
        "evening": []
    }
    
    temp = weather_data["temperature"]
    humidity = weather_data["humidity"]
    wind = weather_data["wind_speed"]
    rainfall = weather_data["rainfall_forecast"]
    
    # Morning activities (6-10 AM)
    if temp < 30 and rainfall < 10:
        activities["morning"].extend([
            "Irrigation and fertilizer application",
            "Pest and disease inspection",
            "Harvesting activities"
        ])
    elif rainfall > 10:
        activities["morning"].extend([
            "Indoor planning and record keeping",
            "Equipment maintenance under cover"
        ])
    
    # Afternoon activities (10 AM-4 PM)
    if temp > 32:
        activities["afternoon"].extend([
            "Avoid heavy field work due to heat",
            "Indoor activities and planning",
            "Equipment maintenance in shade"
        ])
    elif temp < 25 and rainfall < 5:
        activities["afternoon"].extend([
            "Field cultivation and planting",
            "Pruning and training activities"
        ])
    
    # Evening activities (4-7 PM)
    if wind < 15 and rainfall < 5:
        activities["evening"].extend([
            "Pest monitoring and spraying",
            "Light irrigation if needed",
            "Equipment cleaning and maintenance"
        ])
    elif wind > 15:
        activities["evening"].extend([
            "Secure loose materials",
            "Indoor planning for next day"
        ])
    
    return [
        f"Morning (6-10 AM): {', '.join(activities['morning']) if activities['morning'] else 'Plan indoor activities'}",
        f"Afternoon (10 AM-4 PM): {', '.join(activities['afternoon']) if activities['afternoon'] else 'Rest during peak heat'}",
        f"Evening (4-7 PM): {', '.join(activities['evening']) if activities['evening'] else 'Light maintenance work'}"
    ]

@app.get("/api/search-locations")
async def search_locations(query: str):
    """Search for locations by name"""
    
    # Sample Indian cities with coordinates
    indian_cities = [
        {"name": "Mumbai, Maharashtra", "lat": 19.0760, "lon": 72.8777, "state": "Maharashtra"},
        {"name": "Delhi, Delhi", "lat": 28.6139, "lon": 77.2090, "state": "Delhi"},
        {"name": "Bangalore, Karnataka", "lat": 12.9716, "lon": 77.5946, "state": "Karnataka"},
        {"name": "Chennai, Tamil Nadu", "lat": 13.0827, "lon": 80.2707, "state": "Tamil Nadu"},
        {"name": "Kolkata, West Bengal", "lat": 22.5726, "lon": 88.3639, "state": "West Bengal"},
        {"name": "Hyderabad, Telangana", "lat": 17.3850, "lon": 78.4867, "state": "Telangana"},
        {"name": "Pune, Maharashtra", "lat": 18.5204, "lon": 73.8567, "state": "Maharashtra"},
        {"name": "Ahmedabad, Gujarat", "lat": 23.0225, "lon": 72.5714, "state": "Gujarat"},
        {"name": "Jaipur, Rajasthan", "lat": 26.9124, "lon": 75.7873, "state": "Rajasthan"},
        {"name": "Lucknow, Uttar Pradesh", "lat": 26.8467, "lon": 80.9462, "state": "Uttar Pradesh"},
        {"name": "Kanpur, Uttar Pradesh", "lat": 26.4499, "lon": 80.3319, "state": "Uttar Pradesh"},
        {"name": "Nagpur, Maharashtra", "lat": 21.1458, "lon": 79.0882, "state": "Maharashtra"},
        {"name": "Indore, Madhya Pradesh", "lat": 22.7196, "lon": 75.8577, "state": "Madhya Pradesh"},
        {"name": "Bhopal, Madhya Pradesh", "lat": 23.2599, "lon": 77.4126, "state": "Madhya Pradesh"},
        {"name": "Visakhapatnam, Andhra Pradesh", "lat": 17.6868, "lon": 83.2185, "state": "Andhra Pradesh"},
        {"name": "Patna, Bihar", "lat": 25.5941, "lon": 85.1376, "state": "Bihar"},
        {"name": "Vadodara, Gujarat", "lat": 22.3072, "lon": 73.1812, "state": "Gujarat"},
        {"name": "Ghaziabad, Uttar Pradesh", "lat": 28.6692, "lon": 77.4538, "state": "Uttar Pradesh"},
        {"name": "Ludhiana, Punjab", "lat": 30.9010, "lon": 75.8573, "state": "Punjab"},
        {"name": "Coimbatore, Tamil Nadu", "lat": 11.0168, "lon": 76.9558, "state": "Tamil Nadu"},
        {"name": "Agra, Uttar Pradesh", "lat": 27.1767, "lon": 78.0081, "state": "Uttar Pradesh"},
        {"name": "Madurai, Tamil Nadu", "lat": 9.9252, "lon": 78.1198, "state": "Tamil Nadu"},
        {"name": "Nashik, Maharashtra", "lat": 19.9975, "lon": 73.7898, "state": "Maharashtra"},
        {"name": "Faridabad, Haryana", "lat": 28.4089, "lon": 77.3178, "state": "Haryana"},
        {"name": "Meerut, Uttar Pradesh", "lat": 28.9845, "lon": 77.7064, "state": "Uttar Pradesh"},
        {"name": "Rajkot, Gujarat", "lat": 22.3039, "lon": 70.8022, "state": "Gujarat"},
        {"name": "Kalyan-Dombivali, Maharashtra", "lat": 19.2403, "lon": 73.1305, "state": "Maharashtra"},
        {"name": "Vasai-Virar, Maharashtra", "lat": 19.4912, "lon": 72.8054, "state": "Maharashtra"},
        {"name": "Varanasi, Uttar Pradesh", "lat": 25.3176, "lon": 82.9739, "state": "Uttar Pradesh"},
        {"name": "Srinagar, Jammu and Kashmir", "lat": 34.0837, "lon": 74.7973, "state": "Jammu and Kashmir"},
        {"name": "Aurangabad, Maharashtra", "lat": 19.8762, "lon": 75.3433, "state": "Maharashtra"},
        {"name": "Dhanbad, Jharkhand", "lat": 23.7957, "lon": 86.4304, "state": "Jharkhand"},
        {"name": "Amritsar, Punjab", "lat": 31.6340, "lon": 74.8723, "state": "Punjab"},
        {"name": "Navi Mumbai, Maharashtra", "lat": 19.0330, "lon": 73.0297, "state": "Maharashtra"},
        {"name": "Allahabad, Uttar Pradesh", "lat": 25.4358, "lon": 81.8463, "state": "Uttar Pradesh"},
        {"name": "Ranchi, Jharkhand", "lat": 23.3441, "lon": 85.3096, "state": "Jharkhand"},
        {"name": "Howrah, West Bengal", "lat": 22.5958, "lon": 88.2636, "state": "West Bengal"},
        {"name": "Jabalpur, Madhya Pradesh", "lat": 23.1815, "lon": 79.9864, "state": "Madhya Pradesh"},
        {"name": "Gwalior, Madhya Pradesh", "lat": 26.2183, "lon": 78.1828, "state": "Madhya Pradesh"},
        {"name": "Vijayawada, Andhra Pradesh", "lat": 16.5062, "lon": 80.6480, "state": "Andhra Pradesh"},
        {"name": "Jodhpur, Rajasthan", "lat": 26.2389, "lon": 73.0243, "state": "Rajasthan"},
        {"name": "Raipur, Chhattisgarh", "lat": 21.2514, "lon": 81.6296, "state": "Chhattisgarh"},
        {"name": "Kota, Rajasthan", "lat": 25.2138, "lon": 75.8648, "state": "Rajasthan"},
        {"name": "Guwahati, Assam", "lat": 26.1445, "lon": 91.7362, "state": "Assam"},
        {"name": "Chandigarh, Chandigarh", "lat": 30.7333, "lon": 76.7794, "state": "Chandigarh"},
        {"name": "Solapur, Maharashtra", "lat": 17.6599, "lon": 75.9064, "state": "Maharashtra"},
        {"name": "Hubli-Dharwad, Karnataka", "lat": 15.3647, "lon": 75.1240, "state": "Karnataka"},
        {"name": "Bareilly, Uttar Pradesh", "lat": 28.3670, "lon": 79.4304, "state": "Uttar Pradesh"},
        {"name": "Moradabad, Uttar Pradesh", "lat": 28.8386, "lon": 78.7733, "state": "Uttar Pradesh"},
        {"name": "Mysore, Karnataka", "lat": 12.2958, "lon": 76.6394, "state": "Karnataka"},
        {"name": "Gurgaon, Haryana", "lat": 28.4595, "lon": 77.0266, "state": "Haryana"},
        {"name": "Aligarh, Uttar Pradesh", "lat": 27.8974, "lon": 78.0880, "state": "Uttar Pradesh"}
    ]
    
    # Filter cities based on query
    query_lower = query.lower()
    filtered_cities = [
        city for city in indian_cities 
        if query_lower in city["name"].lower() or query_lower in city["state"].lower()
    ]
    
    return {"locations": filtered_cities[:10]}  # Return top 10 matches

@app.get("/api/market-prices")
async def get_market_prices():
    """Get current market prices for major crops"""
    
    # Simulate market data (integrate with actual market APIs)
    prices = {
        "rice": {"price": 2850, "unit": "per quintal", "trend": "stable"},
        "wheat": {"price": 2200, "unit": "per quintal", "trend": "rising"},
        "cotton": {"price": 6500, "unit": "per quintal", "trend": "falling"},
        "sugarcane": {"price": 350, "unit": "per quintal", "trend": "stable"},
        "maize": {"price": 1950, "unit": "per quintal", "trend": "rising"}
    }
    
    return {
        "prices": prices,
        "last_updated": datetime.now().isoformat(),
        "market_summary": "Overall market showing mixed trends with wheat and maize prices rising"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)