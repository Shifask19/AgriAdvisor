import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { I18nProvider, useI18n } from './i18n/i18nContext';
import Navbar from './components/Navbar';
import LanguageSelector from './components/LanguageSelector';
import Dashboard from './pages/Dashboard';
import CropRecommendation from './pages/CropRecommendation';
import DiseaseDetection from './pages/DiseaseDetection';
import WeatherAdvisory from './pages/WeatherAdvisory';
import MarketPrices from './pages/MarketPrices';
import { Box } from '@mui/material';
import './App.css';

// Create Material-UI theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#2e7d32',
    },
    secondary: {
      main: '#4caf50',
    },
  },
});

function AppContent() {
  const { t } = useI18n();
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'crop': return <CropRecommendation />;
      case 'disease': return <DiseaseDetection />;
      case 'weather': return <WeatherAdvisory />;
      case 'market': return <MarketPrices />;
      default: return <Dashboard setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Box sx={{ position: 'relative' }}>
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 1300 }}>
          <LanguageSelector />
        </Box>
      </Box>
      <Box sx={{ flexGrow: 1, backgroundColor: '#f5f5f5' }}>
        {renderCurrentPage()}
      </Box>
    </Box>
  );
};



function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <I18nProvider>
        <AppContent />
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;