import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
} from '@mui/material';
import {
  Agriculture,
  BugReport,
  WbSunny,
  TrendingUp,
} from '@mui/icons-material';
import { useI18n } from '../i18n/i18nContext';

interface DashboardProps {
  setCurrentPage: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setCurrentPage }) => {
  const { t } = useI18n();
  const features = [
    {
      title: t.cropRecommendation,
      description: t.cropRecommendationDesc,
      icon: <Agriculture sx={{ fontSize: 40, color: 'primary.main' }} />,
      page: 'crop',
    },
    {
      title: t.diseaseDetection,
      description: t.diseaseDetectionDesc,
      icon: <BugReport sx={{ fontSize: 40, color: 'error.main' }} />,
      page: 'disease',
    },
    {
      title: t.weatherAdvisory,
      description: t.weatherAdvisoryDesc,
      icon: <WbSunny sx={{ fontSize: 40, color: 'warning.main' }} />,
      page: 'weather',
    },
    {
      title: t.marketPrices,
      description: t.marketPricesDesc,
      icon: <TrendingUp sx={{ fontSize: 40, color: 'success.main' }} />,
      page: 'market',
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box textAlign="center" mb={4}>
        <Typography variant="h3" component="h1" gutterBottom>
          {t.welcomeTitle}
        </Typography>
        <Typography variant="h6" color="text.secondary">
          {t.welcomeSubtitle}
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  {feature.icon}
                  <Typography variant="h5" component="h2" ml={2}>
                    {feature.title}
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary" mb={3}>
                  {feature.description}
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => setCurrentPage(feature.page)}
                  fullWidth
                >
                  {t.getStarted}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box mt={6} textAlign="center">
        <Typography variant="h5" gutterBottom>
          {t.keyStatistics}
        </Typography>
        <Grid container spacing={3} mt={2}>
          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent>
                <Typography variant="h4" color="primary">
                  50+
                </Typography>
                <Typography variant="body2">
                  {t.cropVarietiesSupported}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent>
                <Typography variant="h4" color="primary">
                  95%
                </Typography>
                <Typography variant="body2">
                  {t.diseaseDetectionAccuracy}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card>
              <CardContent>
                <Typography variant="h4" color="primary">
                  24/7
                </Typography>
                <Typography variant="body2">
                  {t.weatherMonitoring}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Dashboard;