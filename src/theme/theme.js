import { createTheme } from '@mui/material/styles';

// Membuat tema kustom untuk aplikasi
const theme = createTheme({
  palette: {
    primary: {
      main: '#1a237e', // Biru tua untuk tema utama
      light: '#4a51a3',
      dark: '#000051',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#0d47a1', // Biru untuk aksen
      light: '#5472d3',
      dark: '#002171',
      contrastText: '#ffffff',
    },
    background: {
      default: '#121212', // Latar belakang hitam
      paper: '#1e1e1e', // Kartu dengan warna hitam yang lebih terang
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0bec5',
    },
  },
  typography: {
    fontFamily: '"Georgia", "Times New Roman", serif',
    h1: {
      fontFamily: '"Cheltenham", "Georgia", serif',
      fontWeight: 700,
    },
    h2: {
      fontFamily: '"Cheltenham", "Georgia", serif',
      fontWeight: 700,
    },
    h3: {
      fontFamily: '"Cheltenham", "Georgia", serif',
      fontWeight: 600,
    },
    h4: {
      fontFamily: '"Cheltenham", "Georgia", serif',
      fontWeight: 600,
    },
    h5: {
      fontFamily: '"Cheltenham", "Georgia", serif',
      fontWeight: 500,
    },
    h6: {
      fontFamily: '"Cheltenham", "Georgia", serif',
      fontWeight: 500,
    },
    body1: {
      fontFamily: '"Georgia", "Times New Roman", serif',
    },
    body2: {
      fontFamily: '"Georgia", "Times New Roman", serif',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 0,
          },
        },
      },
    },
  },
});

export default theme;