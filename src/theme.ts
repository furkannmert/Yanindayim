import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#DDA0DD',
      light: '#E6E6FA',
      dark: '#C8A2C8',
      contrastText: '#2C1810'
    },
    secondary: {
      main: '#D2B48C',
      light: '#F5F5DC',
      dark: '#8B4513',
      contrastText: '#2C1810'
    },
    background: {
      default: '#FFEFD5',
      paper: '#F5F5DC'
    },
    text: {
      primary: '#2C1810',
      secondary: '#8B4513'
    },
    grey: {
      50: '#FFEFD5',
      100: '#F5F5DC',
      200: '#E6E6FA',
      300: '#DDA0DD',
      400: '#D2B48C',
      500: '#C8A2C8',
      600: '#8B4513',
      700: '#2C1810'
    }
  },
  typography: {
    fontFamily: '"Playfair Display", "Inter", serif',
    h1: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 700,
      fontSize: '3.5rem',
      lineHeight: 1.2
    },
    h2: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      fontSize: '2.5rem',
      lineHeight: 1.3
    },
    h3: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 600,
      fontSize: '2rem',
      lineHeight: 1.4
    },
    h4: {
      fontFamily: '"Playfair Display", serif',
      fontWeight: 500,
      fontSize: '1.5rem',
      lineHeight: 1.4
    },
    h5: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.5
    },
    h6: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.5
    },
    body1: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.6
    },
    body2: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: 1.6
    },
    button: {
      fontFamily: '"Inter", sans-serif',
      fontWeight: 600,
      textTransform: 'none'
    }
  },
  shape: {
    borderRadius: 16
  }
});

export default theme;