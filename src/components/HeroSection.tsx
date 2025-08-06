import React from 'react';
import { Box, Typography, Container, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import DecorativeElements from './DecorativeElements';
import FashionHangers from './FashionHangers';

const HeroContainer = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, 
    ${theme.palette.background.default} 0%, 
    ${theme.palette.grey[100]} 50%, 
    ${theme.palette.primary.light} 100%)`,
  minHeight: '60vh',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  overflow: 'hidden',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: `
      url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23DDA0DD" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"),
      radial-gradient(circle at 25% 25%, ${theme.palette.primary.main}10 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, ${theme.palette.secondary.main}08 0%, transparent 50%)
    `,
    zIndex: 0,
  }
}));

const LogoImage = styled('img')(({ theme }) => ({
  maxWidth: '200px',
  height: 'auto',
  borderRadius: '16px',
  boxShadow: '0 8px 32px rgba(221, 160, 221, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0 12px 40px rgba(221, 160, 221, 0.4)',
  }
}));

const AnimatedText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  animation: 'fadeInUp 1s ease-out',
  '@keyframes fadeInUp': {
    '0%': {
      opacity: 0,
      transform: 'translateY(30px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    }
  }
}));

const SubtitleText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  maxWidth: '600px',
  textAlign: 'center',
  animation: 'fadeInUp 1s ease-out 0.3s both',
  '@keyframes fadeInUp': {
    '0%': {
      opacity: 0,
      transform: 'translateY(30px)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateY(0)',
    }
  }
}));

const HeroSection: React.FC = () => {
  return (
    <HeroContainer>
      <DecorativeElements />
      <FashionHangers 
        hangers={[
          {
            id: 'hanger1',
            top: '15%',
            left: '15%',
            delay: 0,
            size: 40,
            clothingType: 'dress',
            clothingColor: '#DDA0DD'
          },
          {
            id: 'hanger2',
            top: '25%',
            right: '20%',
            delay: 2,
            size: 35,
            clothingType: 'shirt',
            clothingColor: '#D2B48C'
          },
          {
            id: 'hanger3',
            top: '70%',
            left: '10%',
            delay: 1,
            size: 38,
            clothingType: 'jacket',
            clothingColor: '#C8A2C8'
          },
          {
            id: 'hanger4',
            top: '75%',
            right: '15%',
            delay: 3,
            size: 42,
            clothingType: 'dress',
            clothingColor: '#8B4513'
          }
        ]}
      />
      <Container maxWidth="lg">
        <Stack 
          direction="column" 
          alignItems="center" 
          spacing={4}
          sx={{ position: 'relative', zIndex: 1 }}
        >
          {/* Logo */}
          <LogoImage
            src="https://images.unsplash.com/photo-1557653038-2eccb2175702?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTAwNDR8MHwxfHNlYXJjaHw5fHxsb2dvJTIwZmFzaGlvbiUyMHR5cG9ncmFwaHklMjBlbGVnYW50fGVufDB8MHx8fDE3NTQ0MzYxMTB8MA&ixlib=rb-4.1.0&q=85"
            alt="Yanındayım - elegant fashion brand logo with modern typography, minimalist design, suitable for luxury fashion styling website - Steven Su on Unsplash"
            width="200"
            height="100"
          />

          {/* Main Title */}
          <AnimatedText variant="h1" component="h1">
            Yanındayım
          </AnimatedText>

          {/* Subtitle */}
          <SubtitleText variant="h5" component="h2">
            Kişisel tarzını keşfet, her gün mükemmel kombinasyonlar yarat. 
            Ruh halin, hava durumu ve tercihlerinle uyumlu stil önerileri al.
          </SubtitleText>

        </Stack>
      </Container>
    </HeroContainer>
  );
};

export default HeroSection;