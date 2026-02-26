import { Card, CardActionArea, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import type { Shoutout } from '../types/shoutout';
import { formatRelativeDate } from '../utils/format';
import { sanitizeText } from '../utils/sanitize';

interface ShoutoutCardProps {
  shoutout: Shoutout;
  onOpen: () => void;
}

export const ShoutoutCard = ({ shoutout, onOpen }: ShoutoutCardProps) => (
  <Card variant="outlined">
    <CardActionArea onClick={onOpen}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip label={shoutout.category} size="small" color="primary" />
          <Typography variant="caption" color="text.secondary">
            {formatRelativeDate(shoutout.createdAt)}
          </Typography>
        </Stack>
        <Typography variant="subtitle2">
          {shoutout.senderName} → {shoutout.recipientName}
        </Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>
          {sanitizeText(shoutout.message)}
        </Typography>
      </CardContent>
      {shoutout.gifPreviewUrl ? (
        <CardMedia component="img" image={shoutout.gifPreviewUrl} alt="Shoutout GIF" sx={{ maxHeight: 220, objectFit: 'cover' }} />
      ) : null}
    </CardActionArea>
  </Card>
);
