import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#e8281a' },
    secondary: { main: '#f6a623' },
    background: { default: '#fff' },
    text: { primary: '#444', secondary: '#1a1a1a' },
  },
  typography: {
    fontFamily: '"Poppins", sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 900 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 900 },
    h3: { fontFamily: '"Playfair Display", serif', fontWeight: 900 },
    h4: { fontFamily: '"Playfair Display", serif', fontWeight: 900 },
    h5: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
    h6: { fontFamily: '"Playfair Display", serif', fontWeight: 700 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          overflowX: 'hidden',
          '&::-webkit-scrollbar': { width: 5 },
          '&::-webkit-scrollbar-thumb': { background: '#e8281a', borderRadius: 10 },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 50,
          fontWeight: 600,
          fontFamily: '"Poppins", sans-serif',
        },
      },
    },
  },
});

export default theme;
