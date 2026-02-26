import { Alert, Box, Button, CircularProgress, Paper, Snackbar, Stack, TextField, Typography } from '@mui/material';
import { useMutation } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createShoutout } from '../api/shoutouts';
import { GifPicker } from '../components/GifPicker';
import { PeoplePicker } from '../components/PeoplePicker';
import { useAccessToken } from '../hooks/useAccessToken';
import type { Category, GifSelection, PersonSummary } from '../types/shoutout';
import { categories } from '../types/shoutout';

const MAX_MESSAGE = 500;

export const NewShoutoutPage = () => {
  const [recipient, setRecipient] = useState<PersonSummary | null>(null);
  const [category, setCategory] = useState<Category>('Teamwork');
  const [message, setMessage] = useState('');
  const [gif, setGif] = useState<GifSelection | undefined>();
  const [toastOpen, setToastOpen] = useState(false);
  const [error, setError] = useState('');
  const { getToken } = useAccessToken();
  const navigate = useNavigate();

  const valid = useMemo(() => Boolean(recipient && message.trim().length > 0 && message.trim().length <= MAX_MESSAGE), [recipient, message]);

  const mutation = useMutation({
    mutationFn: async () => {
      const token = await getToken();
      return createShoutout(token, {
        recipient: recipient!,
        category,
        message: message.trim(),
        gif
      });
    },
    onSuccess: (data) => {
      setToastOpen(true);
      setRecipient(null);
      setMessage('');
      setGif(undefined);
      navigate(`/shoutout/${data.id}`);
    },
    onError: () => {
      setError('Could not send shoutout. Your draft is still here, please retry.');
    }
  });

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Typography variant="h5" fontWeight={700}>Send a shoutout</Typography>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <PeoplePicker value={recipient} onChange={setRecipient} />
        <TextField select SelectProps={{ native: true }} value={category} onChange={(event) => setCategory(event.target.value as Category)} label="Category" required>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </TextField>
        <TextField
          label="Message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          multiline
          minRows={4}
          inputProps={{ maxLength: MAX_MESSAGE }}
          helperText={`${message.length}/${MAX_MESSAGE}`}
        />
        <GifPicker value={gif} onSelect={setGif} />
      </Stack>
      <Box position="fixed" left={0} right={0} bottom={0} p={2} bgcolor="background.paper" borderTop="1px solid" borderColor="divider">
        <Button
          variant="contained"
          fullWidth
          size="large"
          disabled={!valid || mutation.isPending}
          onClick={() => mutation.mutate()}
          startIcon={mutation.isPending ? <CircularProgress color="inherit" size={16} /> : null}
        >
          Send Shoutout
        </Button>
      </Box>
      <Snackbar open={toastOpen} autoHideDuration={3000} onClose={() => setToastOpen(false)}>
        <Alert severity="success" variant="filled">Shoutout sent successfully!</Alert>
      </Snackbar>
    </Paper>
  );
};
