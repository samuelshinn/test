import { Box, Button, Card, CardActionArea, CardMedia, Grid2, IconButton, Stack, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import type { GifSelection } from '../types/shoutout';

interface GiphyImage {
  images: {
    fixed_width: { url: string };
    fixed_width_still: { url: string };
    original: { url: string };
  };
  id: string;
}

interface GifPickerProps {
  value?: GifSelection;
  onSelect: (value?: GifSelection) => void;
}

export const GifPicker = ({ value, onSelect }: GifPickerProps) => {
  const [query, setQuery] = useState('thanks');
  const [results, setResults] = useState<GiphyImage[]>([]);
  const [loading, setLoading] = useState(false);

  const search = async () => {
    if (!import.meta.env.VITE_GIPHY_API_KEY) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://api.giphy.com/v1/gifs/search?api_key=${import.meta.env.VITE_GIPHY_API_KEY}&limit=9&q=${encodeURIComponent(
          query
        )}`
      );
      const data = await response.json();
      setResults(data.data || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1}>
        <TextField
          label="GIF search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          fullWidth
          helperText="Optional. If GIF search fails, send without one."
        />
        <Button onClick={search} variant="outlined" disabled={loading || !import.meta.env.VITE_GIPHY_API_KEY}>
          Search
        </Button>
      </Stack>

      {value ? (
        <Card variant="outlined">
          <CardMedia component="img" image={value.previewUrl} alt="Selected GIF preview" sx={{ maxHeight: 180, objectFit: 'contain' }} />
          <Box p={1} display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="body2">GIF selected</Typography>
            <IconButton onClick={() => onSelect(undefined)} aria-label="Remove selected GIF">
              <DeleteIcon />
            </IconButton>
          </Box>
        </Card>
      ) : null}

      <Grid2 container spacing={1}>
        {results.map((gif) => (
          <Grid2 key={gif.id} size={{ xs: 4 }}>
            <Card variant="outlined">
              <CardActionArea
                onClick={() =>
                  onSelect({
                    url: gif.images.original.url,
                    previewUrl: gif.images.fixed_width_still.url || gif.images.fixed_width.url
                  })
                }
              >
                <CardMedia component="img" image={gif.images.fixed_width.url} sx={{ height: 90, objectFit: 'cover' }} />
              </CardActionArea>
            </Card>
          </Grid2>
        ))}
      </Grid2>
    </Stack>
  );
};
