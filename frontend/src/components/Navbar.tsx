import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from '@mui/material';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import { useI18n } from '../i18n/i18nContext';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const { t } = useI18n();

  const navItems = [
    { label: t.dashboard, key: 'dashboard' },
    { label: t.cropRecommendation, key: 'crop' },
    { label: t.diseaseDetection, key: 'disease' },
    { label: t.weatherAdvisory, key: 'weather' },
    { label: t.marketPrices, key: 'market' },
  ];

  return (
    <AppBar position="static">
      <Toolbar>
        <AgricultureIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          🌾 AgriAdvisor
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.key}
              color="inherit"
              onClick={() => setCurrentPage(item.key)}
              sx={{
                backgroundColor: currentPage === item.key ? 'rgba(255,255,255,0.1)' : 'transparent',
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;