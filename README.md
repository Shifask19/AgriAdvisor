# AgriAdvisor - AI-Powered Agricultural Advisory System

An intelligent agricultural advisory platform designed for Indian farmers, providing crop recommendations, disease detection, and weather-based farming insights.

## Features

- **Crop Recommendation System**: AI-powered suggestions based on soil conditions, climate, and market data
- **Disease Detection**: Computer vision for identifying plant diseases from images
- **Weather Advisory**: Real-time weather-based farming recommendations
- **Market Intelligence**: Price predictions and market trends
- **Soil Health Analysis**: Comprehensive soil condition assessment

## Tech Stack

- **Backend**: Python FastAPI
- **Frontend**: React with TypeScript
- **ML Models**: scikit-learn, TensorFlow
- **Database**: SQLite (development), PostgreSQL (production)
- **Image Processing**: OpenCV, PIL

## Quick Start

```bash
# Backend setup
cd backend
pip install -r requirements.txt
uvicorn main:app --reload

# Frontend setup
cd frontend
npm install
npm start
```

## API Endpoints

- `POST /api/crop-recommendation` - Get crop suggestions
- `POST /api/disease-detection` - Analyze plant images
- `GET /api/weather-advisory` - Weather-based recommendations
- `GET /api/market-prices` - Current market prices

## Project Structure

```
agri-advisor/
├── backend/           # FastAPI backend
├── frontend/          # React frontend
├── ml-models/         # Machine learning models
├── data/             # Sample datasets
└── docs/             # Documentation
```