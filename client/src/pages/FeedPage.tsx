import { Alert, Box, Button, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchShoutouts } from '../api/shoutouts';
import { ShoutoutCard } from '../components/ShoutoutCard';
import { useAccessToken } from '../hooks/useAccessToken';
import { categories } from '../types/shoutout';

export const FeedPage = () => {
  const navigate = useNavigate();
  const { getToken } = useAccessToken();
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [recipient, setRecipient] = useState('');

  const query = useQuery({
    queryKey: ['shoutouts', skip],
    queryFn: async () => {
      const token = await getToken();
      return fetchShoutouts(token, 20, skip);
    }
  });

  const filtered = useMemo(() => {
    const items = query.data?.items ?? [];
    return items.filter((item) => {
      const passesCategory = category ? item.category === category : true;
      const passesRecipient = recipient ? item.recipientName.toLowerCase().includes(recipient.toLowerCase()) : true;
      const searchable = `${item.senderName} ${item.recipientName} ${item.message}`.toLowerCase();
      const passesSearch = search ? searchable.includes(search.toLowerCase()) : true;
      return passesCategory && passesRecipient && passesSearch;
    });
  }, [category, query.data, recipient, search]);

  if (query.isError) {
    return <Alert severity="error">Could not load shoutouts. Please refresh.</Alert>;
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h5" fontWeight={700}>Recent shoutouts</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
        <TextField label="Search" value={search} onChange={(event) => setSearch(event.target.value)} fullWidth />
        <TextField select label="Category" value={category} onChange={(event) => setCategory(event.target.value)} sx={{ minWidth: 180 }}>
          <MenuItem value="">All</MenuItem>
          {categories.map((item) => (
            <MenuItem key={item} value={item}>{item}</MenuItem>
          ))}
        </TextField>
        <TextField label="Recipient" value={recipient} onChange={(event) => setRecipient(event.target.value)} />
      </Stack>
      {query.isLoading ? <Typography>Loading feed...</Typography> : null}
      {filtered.length === 0 && !query.isLoading ? <Alert severity="info">No shoutouts yet. Be the first to celebrate!</Alert> : null}
      <Stack spacing={1.5}>
        {filtered.map((item) => (
          <ShoutoutCard key={item.id} shoutout={item} onOpen={() => navigate(`/shoutout/${item.id}`)} />
        ))}
      </Stack>
      <Box display="flex" justifyContent="space-between">
        <Button disabled={skip === 0} onClick={() => setSkip((current) => Math.max(0, current - 20))}>Previous</Button>
        <Button onClick={() => setSkip((current) => current + 20)}>Next</Button>
      </Box>
    </Stack>
  );
};
