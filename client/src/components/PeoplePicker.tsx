import { Autocomplete, CircularProgress, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { searchPeople } from '../api/shoutouts';
import { useAccessToken } from '../hooks/useAccessToken';
import type { PersonSummary } from '../types/shoutout';

interface PeoplePickerProps {
  value: PersonSummary | null;
  onChange: (person: PersonSummary | null) => void;
}

export const PeoplePicker = ({ value, onChange }: PeoplePickerProps) => {
  const { getToken } = useAccessToken();
  const [options, setOptions] = useState<PersonSummary[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (input.trim().length < 2) {
        setOptions([]);
        return;
      }

      setLoading(true);
      try {
        const token = await getToken();
        const people = await searchPeople(token, input);
        setOptions(people);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timeout);
  }, [input, getToken]);

  return (
    <Autocomplete
      value={value}
      options={options}
      getOptionLabel={(option) => `${option.displayName} (${option.email})`}
      onChange={(_event, next) => onChange(next)}
      onInputChange={(_event, nextInput) => setInput(nextInput)}
      loading={loading}
      isOptionEqualToValue={(option, selected) => option.aadId === selected.aadId}
      renderInput={(params) => (
        <TextField
          {...params}
          label="To"
          required
          placeholder="Search teammate by name or email"
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress size={16} /> : null}
                {params.InputProps.endAdornment}
              </>
            )
          }}
        />
      )}
    />
  );
};
