import { Alert, Button, Chip, Paper, Stack, Typography } from '@mui/material';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { fetchShoutoutDetail } from '../api/shoutouts';
import { useAccessToken } from '../hooks/useAccessToken';
import { formatRelativeDate } from '../utils/format';
import { sanitizeText } from '../utils/sanitize';

export const ShoutoutDetailPage = () => {
  const { id = '' } = useParams();
  const { getToken } = useAccessToken();

  const query = useQuery({
    queryKey: ['shoutout', id],
    queryFn: async () => {
      const token = await getToken();
      return fetchShoutoutDetail(token, id);
    }
  });

  if (query.isError) return <Alert severity="error">Unable to load shoutout details.</Alert>;
  if (query.isLoading || !query.data) return <Typography>Loading shoutout...</Typography>;

  const shoutout = query.data;

  return (
    <Paper sx={{ p: 3 }}>
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Chip color="primary" label={shoutout.category} />
          <Typography variant="caption">{formatRelativeDate(shoutout.createdAt)}</Typography>
        </Stack>
        <Typography variant="h5">{shoutout.title}</Typography>
        <Typography>From: {shoutout.senderName} ({shoutout.senderEmail})</Typography>
        <Typography>To: {shoutout.recipientName} ({shoutout.recipientEmail})</Typography>
        <Typography>{sanitizeText(shoutout.message)}</Typography>
        {shoutout.gifUrl ? <img src={shoutout.gifUrl} alt="Shoutout GIF" style={{ maxWidth: '100%', borderRadius: 12 }} /> : null}
        <Button
          variant="outlined"
          startIcon={<ContentCopyIcon />}
          onClick={() => navigator.clipboard.writeText(window.location.href)}
        >
          Copy link
        </Button>
      </Stack>
    </Paper>
  );
};
