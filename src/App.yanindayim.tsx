import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import theme from './theme';
import HeroSection from './components/HeroSection';
import FashionForm from './components/FashionForm';
import SideDecorations from './components/SideDecorations';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const App: React.FC = () => {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ 
          minHeight: '100vh',
          background: `linear-gradient(135deg, 
            ${theme.palette.background.default} 0%, 
            ${theme.palette.grey[100]} 100%)`,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <SideDecorations />
          <HeroSection />
          <FashionForm />
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default App;