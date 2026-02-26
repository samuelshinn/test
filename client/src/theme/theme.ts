import { createTheme } from '@mui/material';

export const getTheme = (darkMode: boolean) =>
  createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#4f46e5'
      }
    },
    shape: {
      borderRadius: 12
    }
  });
