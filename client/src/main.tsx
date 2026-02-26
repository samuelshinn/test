import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PublicClientApplication } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import { App } from './App';
import { msalConfig } from './auth/msalConfig';
import { getTheme } from './theme/theme';

const queryClient = new QueryClient();
const msalInstance = new PublicClientApplication(msalConfig);

const Root = () => {
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <MsalProvider instance={msalInstance}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={getTheme(darkMode)}>
          <CssBaseline />
          <BrowserRouter>
            <App darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} />
          </BrowserRouter>
        </ThemeProvider>
      </QueryClientProvider>
    </MsalProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
