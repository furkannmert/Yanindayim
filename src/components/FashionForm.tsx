import React, { useState } from 'react';
import { 
  Container, 
  Paper, 
  Stack, 
  Button, 
  Typography, 
  Box,
  Divider,
  Alert,
  Fade
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SendIcon from '@mui/icons-material/Send';
import WeatherSelector from './WeatherSelector';
import MultiSelectChips from './MultiSelectChips';
import ColorPalette from './ColorPalette';
import DecorativeElements from './DecorativeElements';

const StyledPaper = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.8)',
  backdropFilter: 'blur(20px)',
  borderRadius: '32px',
  border: '1px solid rgba(221, 160, 221, 0.2)',
  padding: theme.spacing(4),
  boxShadow: '0 20px 60px rgba(221, 160, 221, 0.15)',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  }
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  borderRadius: '24px',
  padding: '16px 32px',
  fontSize: '1.1rem',
  fontWeight: 600,
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  boxShadow: '0 8px 24px rgba(221, 160, 221, 0.4)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 12px 32px rgba(221, 160, 221, 0.5)',
    background: `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
  },
  '&:active': {
    transform: 'translateY(0)',
  }
}));

const SectionDivider = styled(Divider)(({ theme }) => ({
  margin: theme.spacing(4, 0),
  '&::before, &::after': {
    borderColor: theme.palette.primary.main + '30',
  }
}));

interface FormData {
  weather: string;
  moods: string[];
  otherMood: string;
  purposes: string[];
  otherPurpose: string;
  styles: string[];
  colors: string[];
}

const moodOptions = [
  'Mutlu', 'Enerjik', 'Rahat', 'Romantik', 'Güvenli', 'Yaratıcı', 
  'Profesyonel', 'Eğlenceli', 'Sakin', 'Cesur'
];

const purposeOptions = [
  'İş/Ofis', 'Günlük', 'Akşam Yemeği', 'Parti', 'Spor', 'Alışveriş',
  'Randevu', 'Tatil', 'Özel Etkinlik', 'Ev'
];

const styleOptions = [
  'Minimalist', 'Bohem', 'Klasik', 'Modern', 'Vintage', 'Spor',
  'Şık', 'Rahat', 'Edgy', 'Feminen', 'Maskülen', 'Eklektik'
];

const FashionForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    weather: '',
    moods: [],
    otherMood: '',
    purposes: [],
    otherPurpose: '',
    styles: [],
    colors: []
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const isFormValid = () => {
    return formData.weather && 
           (formData.moods.length > 0 || formData.otherMood) &&
           (formData.purposes.length > 0 || formData.otherPurpose) &&
           formData.styles.length > 0 &&
           formData.colors.length > 0;
  };

  return (
    <Box sx={{ position: 'relative', py: 4 }}>
      <DecorativeElements />
      <Container maxWidth="md">
        <StyledPaper elevation={0}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={4}>
            {/* Weather Section */}
            <WeatherSelector
              value={formData.weather}
              onChange={(value) => setFormData(prev => ({ ...prev, weather: value }))}
            />

            <SectionDivider />

            {/* Mood Section */}
            <MultiSelectChips
              title="Ruh Halin"
              options={moodOptions}
              selectedValues={formData.moods}
              onChange={(values) => setFormData(prev => ({ ...prev, moods: values }))}
              hasOtherOption
              otherValue={formData.otherMood}
              onOtherChange={(value) => setFormData(prev => ({ ...prev, otherMood: value }))}
              placeholder="Ruh halinizi tarif edin..."
            />

            <SectionDivider />

            {/* Purpose Section */}
            <MultiSelectChips
              title="Giyim Amacın"
              options={purposeOptions}
              selectedValues={formData.purposes}
              onChange={(values) => setFormData(prev => ({ ...prev, purposes: values }))}
              hasOtherOption
              otherValue={formData.otherPurpose}
              onOtherChange={(value) => setFormData(prev => ({ ...prev, otherPurpose: value }))}
              placeholder="Hangi amaçla giyineceksiniz?"
            />

            <SectionDivider />

            {/* Style Section */}
            <MultiSelectChips
              title="Stil Tercihlerin"
              options={styleOptions}
              selectedValues={formData.styles}
              onChange={(values) => setFormData(prev => ({ ...prev, styles: values }))}
            />

            <SectionDivider />

            {/* Color Section */}
            <ColorPalette
              selectedColors={formData.colors}
              onChange={(colors) => setFormData(prev => ({ ...prev, colors }))}
            />

            {/* Success Message */}
            <Fade in={showSuccess}>
              <Alert 
                severity="success" 
                sx={{ 
                  borderRadius: '16px',
                  backgroundColor: 'rgba(76, 175, 80, 0.1)',
                  border: '1px solid rgba(76, 175, 80, 0.3)'
                }}
              >
                Tercihlerin kaydedildi! Kısa sürede size özel kombinasyonlar hazırlanacak.
              </Alert>
            </Fade>

            {/* Submit Button */}
            <Box sx={{ textAlign: 'center', pt: 2 }}>
              <SubmitButton
                type="submit"
                variant="contained"
                size="large"
                endIcon={<SendIcon />}
                disabled={!isFormValid()}
              >
                Kombinasyon Önerilerini Al
              </SubmitButton>
              {!isFormValid() && (
                <Typography 
                  variant="caption" 
                  sx={{ 
                    display: 'block', 
                    mt: 1, 
                    color: 'text.secondary',
                    fontStyle: 'italic'
                  }}
                >
                  Lütfen tüm alanları doldurun
                </Typography>
              )}
            </Box>
          </Stack>
        </form>
        </StyledPaper>
      </Container>
    </Box>
  );
};

export default FashionForm;