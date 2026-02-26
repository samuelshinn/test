import { AppBar, Avatar, Box, Button, Container, IconButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useState } from 'react';
import { Link as RouterLink, Outlet, useNavigate } from 'react-router-dom';
import { useMsal } from '@azure/msal-react';

interface AppShellProps {
  darkMode: boolean;
  onToggleTheme: () => void;
}

export const AppShell = ({ darkMode, onToggleTheme }: AppShellProps) => {
  const { instance, accounts } = useMsal();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const account = accounts[0];

  const initials = account?.name
    ?.split(' ')
    .map((v) => v[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Box minHeight="100vh" bgcolor="background.default">
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>Team Shoutouts</Typography>
          <Button component={RouterLink} to="/" color="inherit">Feed</Button>
          <Button component={RouterLink} to="/new" color="inherit" variant="contained" sx={{ ml: 1 }}>New</Button>
          <IconButton aria-label="Toggle theme" onClick={onToggleTheme} sx={{ ml: 1 }}>
            {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <IconButton onClick={(event) => setAnchorEl(event.currentTarget)} sx={{ ml: 1 }} aria-label="Account menu">
            <Avatar>{initials}</Avatar>
          </IconButton>
          <Menu open={Boolean(anchorEl)} anchorEl={anchorEl} onClose={() => setAnchorEl(null)}>
            <MenuItem disabled>{account?.name}</MenuItem>
            <MenuItem
              onClick={() => {
                instance.logoutRedirect();
                navigate('/login');
              }}
            >
              Sign out
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md" sx={{ py: 3, pb: { xs: 12, md: 3 } }}>
        <Outlet />
      </Container>
    </Box>
  );
};
