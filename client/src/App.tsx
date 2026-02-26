import { Navigate, Route, Routes } from 'react-router-dom';
import { useIsAuthenticated } from '@azure/msal-react';
import { FeedPage } from './pages/FeedPage';
import { LoginPage } from './pages/LoginPage';
import { NewShoutoutPage } from './pages/NewShoutoutPage';
import { ShoutoutDetailPage } from './pages/ShoutoutDetailPage';
import { AppShell } from './components/AppShell';

interface AppProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

const ProtectedRoutes = ({ darkMode, onToggleTheme }: AppProps) => (
  <Routes>
    <Route element={<AppShell darkMode={darkMode} onToggleTheme={onToggleTheme} />}>
      <Route path="/" element={<FeedPage />} />
      <Route path="/new" element={<NewShoutoutPage />} />
      <Route path="/shoutout/:id" element={<ShoutoutDetailPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export const App = ({ darkMode, onToggleTheme }: AppProps) => {
  const isAuthenticated = useIsAuthenticated();

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return <ProtectedRoutes darkMode={darkMode} onToggleTheme={onToggleTheme} />;
};
