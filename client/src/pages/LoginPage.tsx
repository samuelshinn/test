import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../auth/msalConfig';

export const LoginPage = () => {
  const { instance } = useMsal();

  return (
    <Box minHeight="100vh" display="grid" sx={{ placeItems: 'center', p: 2 }}>
      <Paper sx={{ p: 4, maxWidth: 420, width: '100%' }}>
        <Stack spacing={2}>
          <Typography variant="h4" fontWeight={700}>
            Team Shoutouts
          </Typography>
          <Typography color="text.secondary">Celebrate wins and recognize teammates in one quick flow.</Typography>
          <Button variant="contained" size="large" onClick={() => instance.loginRedirect(loginRequest)}>
            Sign in with Microsoft
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};
