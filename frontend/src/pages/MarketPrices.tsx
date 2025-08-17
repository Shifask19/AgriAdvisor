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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  TrendingFlat,
  Refresh,
} from '@mui/icons-material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import api from '../services/api';

interface CropPrice {
  price: number;
  unit: string;
  trend: 'rising' | 'falling' | 'stable';
}

interface MarketData {
  prices: Record<string, CropPrice>;
  last_updated: string;
  market_summary: string;
}

const MarketPrices: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sample historical data for chart
  const historicalData = [
    { month: 'Jan', rice: 2800, wheat: 2100, cotton: 6800, maize: 1900 },
    { month: 'Feb', rice: 2820, wheat: 2150, cotton: 6700, maize: 1920 },
    { month: 'Mar', rice: 2850, wheat: 2200, cotton: 6500, maize: 1950 },
    { month: 'Apr', rice: 2850, wheat: 2200, cotton: 6500, maize: 1950 },
  ];

  const fetchMarketPrices = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get('/market-prices');
      setMarketData(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch market prices. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMarketPrices();
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'rising':
        return <TrendingUp color="success" />;
      case 'falling':
        return <TrendingDown color="error" />;
      default:
        return <TrendingFlat color="action" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'rising':
        return 'success';
      case 'falling':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Market Prices
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Stay updated with current crop prices and market trends
      </Typography>

      <Box mb={3}>
        <Button
          variant="contained"
          onClick={fetchMarketPrices}
          disabled={loading}
          startIcon={<Refresh />}
        >
          {loading ? 'Loading...' : 'Refresh Prices'}
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 4 }}>
          {error}
        </Alert>
      )}

      {marketData && (
        <>
          {/* Market Summary */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Market Summary
              </Typography>
              <Alert severity="info">
                {marketData.market_summary}
              </Alert>
              <Typography variant="body2" color="text.secondary" mt={2}>
                Last updated: {new Date(marketData.last_updated).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>

          {/* Price Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {Object.entries(marketData.prices).map(([crop, data]) => (
              <Grid item xs={12} sm={6} md={4} key={crop}>
                <Card>
                  <CardContent>
                    <Box display="flex" justifyContent="between" alignItems="center" mb={2}>
                      <Typography variant="h6" sx={{ textTransform: 'capitalize' }}>
                        {crop}
                      </Typography>
                      {getTrendIcon(data.trend)}
                    </Box>
                    <Typography variant="h4" color="primary" gutterBottom>
                      ₹{data.price.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      {data.unit}
                    </Typography>
                    <Chip
                      label={data.trend.charAt(0).toUpperCase() + data.trend.slice(1)}
                      color={getTrendColor(data.trend)}
                      size="small"
                    />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* Price Table */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Detailed Price Information
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Crop</TableCell>
                      <TableCell align="right">Price (₹)</TableCell>
                      <TableCell align="center">Unit</TableCell>
                      <TableCell align="center">Trend</TableCell>
                      <TableCell align="center">Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {Object.entries(marketData.prices).map(([crop, data]) => (
                      <TableRow key={crop}>
                        <TableCell sx={{ textTransform: 'capitalize', fontWeight: 'medium' }}>
                          {crop}
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="h6" color="primary">
                            {data.price.toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">{data.unit}</TableCell>
                        <TableCell align="center">
                          <Box display="flex" justifyContent="center">
                            {getTrendIcon(data.trend)}
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={data.trend}
                            color={getTrendColor(data.trend)}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          {/* Price Trends Chart */}
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Price Trends (Last 4 Months)
              </Typography>
              <Box sx={{ width: '100%', height: 400 }}>
                <ResponsiveContainer>
                  <LineChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`₹${value}`, 'Price']} />
                    <Line type="monotone" dataKey="rice" stroke="#2e7d32" strokeWidth={2} name="Rice" />
                    <Line type="monotone" dataKey="wheat" stroke="#ff9800" strokeWidth={2} name="Wheat" />
                    <Line type="monotone" dataKey="cotton" stroke="#1976d2" strokeWidth={2} name="Cotton" />
                    <Line type="monotone" dataKey="maize" stroke="#d32f2f" strokeWidth={2} name="Maize" />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          {/* Market Tips */}
          <Card sx={{ mt: 4 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Market Tips
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Alert severity="success">
                    <Typography variant="subtitle2" gutterBottom>
                      Best Time to Sell
                    </Typography>
                    <Typography variant="body2">
                      Monitor price trends and sell when prices are rising or at peak levels.
                      Consider seasonal demand patterns.
                    </Typography>
                  </Alert>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Alert severity="info">
                    <Typography variant="subtitle2" gutterBottom>
                      Storage Strategy
                    </Typography>
                    <Typography variant="body2">
                      Store crops when prices are low and expected to rise.
                      Ensure proper storage conditions to maintain quality.
                    </Typography>
                  </Alert>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </>
      )}
    </Container>
  );
};

export default MarketPrices;