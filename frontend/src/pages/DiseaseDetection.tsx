import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Alert,
  Chip,
  LinearProgress,
  Paper,
} from '@mui/material';
import { CloudUpload, PhotoCamera } from '@mui/icons-material';
import api from '../services/api';

interface DiseaseResult {
  disease: string;
  confidence: number;
  treatment: string;
  severity: string;
}

const DiseaseDetection: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await api.post('/disease-detection', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'error';
      case 'moderate': return 'warning';
      case 'low': return 'info';
      default: return 'success';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Plant Disease Detection
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Upload a photo of your plant to detect diseases and get treatment recommendations
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Upload Plant Image
          </Typography>
          
          <Box
            sx={{
              border: '2px dashed #ccc',
              borderRadius: 2,
              p: 4,
              textAlign: 'center',
              mb: 3,
              backgroundColor: '#fafafa',
            }}
          >
            {previewUrl ? (
              <Box>
                <img
                  src={previewUrl}
                  alt="Plant preview"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '300px',
                    objectFit: 'contain',
                    marginBottom: '16px',
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  {selectedFile?.name}
                </Typography>
              </Box>
            ) : (
              <Box>
                <PhotoCamera sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="body1" color="text.secondary">
                  Click to upload or drag and drop your plant image here
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Supported formats: JPG, PNG, JPEG
                </Typography>
              </Box>
            )}
          </Box>

          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="image-upload"
            type="file"
            onChange={handleFileSelect}
          />
          <label htmlFor="image-upload">
            <Button
              variant="outlined"
              component="span"
              startIcon={<CloudUpload />}
              sx={{ mr: 2 }}
            >
              Choose Image
            </Button>
          </label>

          {selectedFile && (
            <Button
              variant="contained"
              onClick={handleAnalyze}
              disabled={loading}
              startIcon={<PhotoCamera />}
            >
              {loading ? 'Analyzing...' : 'Analyze Image'}
            </Button>
          )}

          {loading && <LinearProgress sx={{ mt: 2 }} />}
        </CardContent>
      </Card>

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {result && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Analysis Results
            </Typography>

            <Paper elevation={1} sx={{ p: 3, mb: 3 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5" component="h3">
                  {result.disease}
                </Typography>
                <Box>
                  <Chip
                    label={`${Math.round(result.confidence * 100)}% Confidence`}
                    color={result.confidence > 0.8 ? 'success' : 'warning'}
                    sx={{ mr: 1 }}
                  />
                  <Chip
                    label={result.severity.charAt(0).toUpperCase() + result.severity.slice(1)}
                    color={getSeverityColor(result.severity)}
                  />
                </Box>
              </Box>

              <LinearProgress
                variant="determinate"
                value={result.confidence * 100}
                sx={{ mb: 3 }}
              />

              <Typography variant="h6" gutterBottom>
                Recommended Treatment:
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {result.treatment}
              </Typography>

              {result.disease !== 'Healthy' && (
                <Alert severity="info">
                  <Typography variant="body2">
                    <strong>Additional Tips:</strong>
                    <br />
                    • Monitor the affected area regularly
                    • Ensure proper ventilation around plants
                    • Avoid overhead watering if possible
                    • Remove and dispose of affected plant parts
                    • Consider consulting with a local agricultural expert
                  </Typography>
                </Alert>
              )}
            </Paper>
          </CardContent>
        </Card>
      )}
    </Container>
  );
};

export default DiseaseDetection;