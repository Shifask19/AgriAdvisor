import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Box,
  Alert,
  Chip,
  LinearProgress,
} from '@mui/material';
import api from '../services/api';

interface SoilData {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  ph: number;
  rainfall: number;
  temperature: number;
  humidity: number;
}

interface CropRecommendation {
  crop: string;
  confidence: number;
  reasons: string[];
}

const CropRecommendation: React.FC = () => {
  const [soilData, setSoilData] = useState<SoilData>({
    nitrogen: 50,
    phosphorus: 30,
    potassium: 40,
    ph: 6.5,
    rainfall: 800,
    temperature: 25,
    humidity: 70,
  });

  const [recommendations, setRecommendations] = useState<CropRecommendation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof SoilData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSoilData({
      ...soilData,
      [field]: parseFloat(event.target.value) || 0,
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await api.post('/crop-recommendation', soilData);
      setRecommendations(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to get crop recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Crop Recommendation System
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Enter your soil and climate conditions to get AI-powered crop recommendations
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Soil & Climate Data
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Nitrogen (kg/ha)"
                    type="number"
                    value={soilData.nitrogen}
                    onChange={handleInputChange('nitrogen')}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phosphorus (kg/ha)"
                    type="number"
                    value={soilData.phosphorus}
                    onChange={handleInputChange('phosphorus')}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Potassium (kg/ha)"
                    type="number"
                    value={soilData.potassium}
                    onChange={handleInputChange('potassium')}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="pH Level"
                    type="number"
                    inputProps={{ step: 0.1, min: 0, max: 14 }}
                    value={soilData.ph}
                    onChange={handleInputChange('ph')}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Annual Rainfall (mm)"
                    type="number"
                    value={soilData.rainfall}
                    onChange={handleInputChange('rainfall')}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Temperature (°C)"
                    type="number"
                    value={soilData.temperature}
                    onChange={handleInputChange('temperature')}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Humidity (%)"
                    type="number"
                    inputProps={{ min: 0, max: 100 }}
                    value={soilData.humidity}
                    onChange={handleInputChange('humidity')}
                    margin="normal"
                  />
                </Grid>
              </Grid>

              <Box mt={3}>
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={loading}
                  fullWidth
                  size="large"
                >
                  {loading ? 'Analyzing...' : 'Get Recommendations'}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recommended Crops
              </Typography>

              {loading && <LinearProgress sx={{ mb: 2 }} />}
              
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              {recommendations.length > 0 ? (
                <Box>
                  {recommendations.map((rec, index) => (
                    <Card key={index} variant="outlined" sx={{ mb: 2 }}>
                      <CardContent>
                        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                          <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                            {rec.crop}
                          </Typography>
                          <Chip
                            label={`${Math.round(rec.confidence * 100)}% Match`}
                            color={rec.confidence > 0.8 ? 'success' : rec.confidence > 0.6 ? 'warning' : 'default'}
                          />
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={rec.confidence * 100}
                          sx={{ mb: 2 }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          Reasons:
                        </Typography>
                        {rec.reasons.map((reason, idx) => (
                          <Typography key={idx} variant="body2" sx={{ ml: 1 }}>
                            • {reason}
                          </Typography>
                        ))}
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              ) : (
                !loading && (
                  <Typography variant="body2" color="text.secondary">
                    Enter your soil and climate data to get crop recommendations
                  </Typography>
                )
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CropRecommendation;