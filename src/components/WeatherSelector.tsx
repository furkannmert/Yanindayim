import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, Stack, Typography, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import AcUnitIcon from '@mui/icons-material/AcUnit';

const StyledFormControl = styled(FormControl)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    border: '1px solid rgba(221, 160, 221, 0.3)',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused': {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderColor: theme.palette.primary.main,
      boxShadow: `0 0 0 2px ${theme.palette.primary.main}20`,
    }
  }
}));

const WeatherOption = styled(MenuItem)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5),
  borderRadius: '8px',
  margin: '4px 8px',
  transition: 'all 0.2s ease',
  '&:hover': {
    backgroundColor: theme.palette.primary.main + '20',
    transform: 'translateX(4px)',
  },
  '&.Mui-selected': {
    backgroundColor: theme.palette.primary.main + '30',
    '&:hover': {
      backgroundColor: theme.palette.primary.main + '40',
    }
  }
}));

interface WeatherSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const weatherOptions = [
  { value: 'sunny', label: 'Güneşli', icon: <WbSunnyIcon sx={{ color: '#FFA500' }} /> },
  { value: 'cloudy', label: 'Bulutlu', icon: <CloudIcon sx={{ color: '#87CEEB' }} /> },
  { value: 'rainy', label: 'Yağmurlu', icon: <UmbrellaIcon sx={{ color: '#4682B4' }} /> },
  { value: 'snowy', label: 'Karlı', icon: <AcUnitIcon sx={{ color: '#B0E0E6' }} /> },
];

const WeatherSelector: React.FC<WeatherSelectorProps> = ({ value, onChange }) => {
  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 2, color: 'text.primary', fontWeight: 600 }}>
        Hava Durumu
      </Typography>
      <StyledFormControl fullWidth>
        <InputLabel id="weather-label">Bugünkü hava durumu nasıl?</InputLabel>
        <Select
          labelId="weather-label"
          value={value}
          label="Bugünkü hava durumu nasıl?"
          onChange={(e) => onChange(e.target.value)}
        >
          {weatherOptions.map((option) => (
            <WeatherOption key={option.value} value={option.value}>
              {option.icon}
              <Typography variant="body1">{option.label}</Typography>
            </WeatherOption>
          ))}
        </Select>
      </StyledFormControl>
    </Box>
  );
};

export default WeatherSelector;