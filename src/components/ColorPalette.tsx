import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckIcon from '@mui/icons-material/Check';

const ColorSwatch = styled(Box)<{ color: string; selected: boolean }>(({ theme, color, selected }) => ({
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  backgroundColor: color,
  cursor: 'pointer',
  position: 'relative',
  transition: 'all 0.3s ease',
  border: selected ? `4px solid ${theme.palette.primary.main}` : '4px solid rgba(255, 255, 255, 0.8)',
  boxShadow: selected 
    ? `0 8px 24px ${color}40, 0 0 0 2px ${theme.palette.primary.main}20`
    : `0 4px 12px ${color}30`,
  '&:hover': {
    transform: 'scale(1.1)',
    boxShadow: `0 8px 24px ${color}50, 0 0 0 2px ${theme.palette.primary.main}30`,
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: '-2px',
    borderRadius: '50%',
    background: `linear-gradient(45deg, ${color}, ${color}80)`,
    zIndex: -1,
  }
}));

const CheckIconWrapper = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: 'rgba(255, 255, 255, 0.9)',
  borderRadius: '50%',
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

interface ColorPaletteProps {
  selectedColors: string[];
  onChange: (colors: string[]) => void;
}

const colorOptions = [
  { name: 'Siyah', value: '#2C1810' },
  { name: 'Beyaz', value: '#F5F5DC' },
  { name: 'Kırmızı', value: '#DC143C' },
  { name: 'Mavi', value: '#4169E1' },
  { name: 'Yeşil', value: '#228B22' },
  { name: 'Sarı', value: '#FFD700' },
  { name: 'Pembe', value: '#DDA0DD' },
  { name: 'Mor', value: '#8A2BE2' },
  { name: 'Turuncu', value: '#FF8C00' },
  { name: 'Kahverengi', value: '#8B4513' },
  { name: 'Gri', value: '#808080' },
  { name: 'Lacivert', value: '#191970' },
];

const ColorPalette: React.FC<ColorPaletteProps> = ({ selectedColors, onChange }) => {
  const handleColorClick = (colorValue: string) => {
    const newColors = selectedColors.includes(colorValue)
      ? selectedColors.filter(c => c !== colorValue)
      : [...selectedColors, colorValue];
    onChange(newColors);
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, color: 'text.primary', fontWeight: 600 }}>
        Renk Tercihleri
      </Typography>
      <Stack direction="row" flexWrap="wrap" gap={2} justifyContent="center">
        {colorOptions.map((color) => {
          const isSelected = selectedColors.includes(color.value);
          return (
            <Box key={color.value} sx={{ textAlign: 'center' }}>
              <ColorSwatch
                color={color.value}
                selected={isSelected}
                onClick={() => handleColorClick(color.value)}
              >
                {isSelected && (
                  <CheckIconWrapper>
                    <CheckIcon sx={{ fontSize: '16px', color: 'text.primary' }} />
                  </CheckIconWrapper>
                )}
              </ColorSwatch>
              <Typography 
                variant="caption" 
                sx={{ 
                  mt: 1, 
                  display: 'block',
                  color: 'text.secondary',
                  fontWeight: isSelected ? 600 : 400,
                  transition: 'all 0.3s ease'
                }}
              >
                {color.name}
              </Typography>
            </Box>
          );
        })}
      </Stack>
    </Box>
  );
};

export default ColorPalette;