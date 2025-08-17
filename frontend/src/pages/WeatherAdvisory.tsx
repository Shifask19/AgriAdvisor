import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Button,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Autocomplete,
  CircularProgress,
} from '@mui/material';
import {
  Thermostat,
  Water,
  Air,
  Opacity,
  CheckCircle,
  Warning,
  LocationOn,
  Search,
  MyLocation,
} from '@mui/icons-material';
import api from '../services/api';

interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall_forecast: number;
  wind_speed: number;
  conditions: string;
}

interface WeatherAdvisory {
  weather: WeatherData;
  advisories: string[];
  best_activities: string[];
  location_info: string;
}

interface LocationOption {
  name: string;
  lat: number;
  lon: number;
  state: string;
}

const WeatherAdvisory: React.FC = () => {
  const [advisory, setAdvisory] = useState<WeatherAdvisory | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{ lat: number; lon: number; name?: string } | null>(null);
  const [locationOptions, setLocationOptions] = useState<LocationOption[]>([]);
  const [locationSearch, setLocationSearch] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  const getLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
            name: 'Current Location'
          });
          setLoading(false);
        },
        () => {
          // Use default location (Delhi) if geolocation fails
          setLocation({ 
            lat: 28.6139, 
            lon: 77.2090, 
            name: 'Delhi, India (Default)' 
          });
          setLoading(false);
        }
      );
    } else {
      setLocation({ 
        lat: 28.6139, 
        lon: 77.2090, 
        name: 'Delhi, India (Default)' 
      });
    }
  };

  const searchLocations = async (query: string) => {
    if (query.length < 2) {
      setLocationOptions([]);
      return;
    }

    setSearchLoading(true);
    try {
      const response = await api.get(`/search-locations?query=${encodeURIComponent(query)}`);
      setLocationOptions(response.data.locations);
    } catch (err: any) {
      console.error('Location search failed:', err);
      setLocationOptions([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleLocationSelect = (selectedLocation: LocationOption | null) => {
    if (selectedLocation) {
      setLocation({
        lat: selectedLocation.lat,
        lon: selectedLocation.lon,
        name: selectedLocation.name
      });
    }
  };

  const fetchWeatherAdvisory = async () => {
    if (!location) return;

    setLoading(true);
    setError(null);

    try {
      const response = await api.post('/weather-advisory', {
        latitude: location.lat,
        longitude: location.lon,
      });
      setAdvisory(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch weather advisory. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getLocation();
  }, []);

  useEffect(() => {
    if (location) {
      fetchWeatherAdvisory();
    }
  }, [location]);

  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return '☀️';
      case 'partly_cloudy': return '⛅';
      case 'cloudy': return '☁️';
      case 'rainy': return '🌧️';
      default: return '🌤️';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Weather Advisory
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Get real-time weather-based farming recommendations for your location
      </Typography>

      <Box mb={3}>
        <Button
          variant="contained"
          onClick={fetchWeatherAdvisory}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Refresh Weather Data'}
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {advisory && (
        <Grid container spacing={4}>
          {/* Current Weather */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Current Weather Conditions
                </Typography>
                
                <Box display="flex" alignItems="center" mb={3}>
                  <Typography variant="h2" sx={{ mr: 2 }}>
                    {getConditionIcon(advisory.weather.conditions)}
                  </Typography>
                  <Box>
                    <Typography variant="h4">
                      {advisory.weather.temperature}°C
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {advisory.weather.conditions.replace('_', ' ').toUpperCase()}
                    </Typography>
                  </Box>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Box display="flex" alignItems="center">
                      <Opacity sx={{ mr: 1, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Humidity
                        </Typography>
                        <Typography variant="h6">
                          {advisory.weather.humidity}%
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box display="flex" alignItems="center">
                      <Water sx={{ mr: 1, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Rainfall
                        </Typography>
                        <Typography variant="h6">
                          {advisory.weather.rainfall_forecast}mm
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={6}>
                    <Box display="flex" alignItems="center">
                      <Air sx={{ mr: 1, color: 'primary.main' }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Wind Speed
                        </Typography>
                        <Typography variant="h6">
                          {advisory.weather.wind_speed} km/h
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Weather Advisories */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Weather Alerts & Advisories
                </Typography>
                
                {advisory.advisories.length > 0 ? (
                  <List>
                    {advisory.advisories.map((advice, index) => (
                      <ListItem key={index}>
                        <ListItemIcon>
                          <Warning color="warning" />
                        </ListItemIcon>
                        <ListItemText primary={advice} />
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Alert severity="success">
                    <Typography variant="body2">
                      No weather alerts at this time. Conditions are favorable for farming activities.
                    </Typography>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Recommended Activities */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Recommended Farm Activities
                </Typography>
                
                <List>
                  {advisory.best_activities.map((activity, index) => (
                    <ListItem key={index}>
                      <ListItemIcon>
                        <CheckCircle color="success" />
                      </ListItemIcon>
                      <ListItemText primary={activity} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Weather Tips */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  General Weather Tips
                </Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <Alert severity="info" sx={{ height: '100%' }}>
                      <Typography variant="subtitle2" gutterBottom>
                        Temperature Management
                      </Typography>
                      <Typography variant="body2">
                        Monitor soil temperature and adjust planting schedules accordingly. 
                        Use mulching during extreme temperatures.
                      </Typography>
                    </Alert>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Alert severity="info" sx={{ height: '100%' }}>
                      <Typography variant="subtitle2" gutterBottom>
                        Water Management
                      </Typography>
                      <Typography variant="body2">
                        Plan irrigation based on rainfall forecasts. 
                        Ensure proper drainage during heavy rain periods.
                      </Typography>
                    </Alert>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Alert severity="info" sx={{ height: '100%' }}>
                      <Typography variant="subtitle2" gutterBottom>
                        Crop Protection
                      </Typography>
                      <Typography variant="body2">
                        Use protective covers during adverse weather. 
                        Monitor for pest and disease outbreaks after rain.
                      </Typography>
                    </Alert>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default WeatherAdvisory;