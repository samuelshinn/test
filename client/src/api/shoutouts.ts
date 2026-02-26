import { http, withAuthHeader } from './http';
import type { CreateShoutoutPayload, PersonSummary, Shoutout } from '../types/shoutout';

export const fetchMe = async (token: string) => {
  const { data } = await http.get('/api/shoutouts/me', withAuthHeader(token));
  return data as { id: string; displayName: string; mail: string; userPrincipalName: string };
};

export const searchPeople = async (token: string, query: string) => {
  const { data } = await http.get('/api/shoutouts/people', {
    ...withAuthHeader(token),
    params: { query }
  });
  return data as PersonSummary[];
};

export const fetchShoutouts = async (token: string, top = 20, skip = 0) => {
  const { data } = await http.get('/api/shoutouts', {
    ...withAuthHeader(token),
    params: { top, skip }
  });
  return data as { items: Shoutout[]; nextLink: string | null };
};

export const createShoutout = async (token: string, payload: CreateShoutoutPayload) => {
  const { data } = await http.post('/api/shoutouts', payload, withAuthHeader(token));
  return data as Shoutout;
};

export const fetchShoutoutDetail = async (token: string, id: string) => {
  const { data } = await http.get(`/api/shoutouts/${id}`, withAuthHeader(token));
  return data as Shoutout;
};
