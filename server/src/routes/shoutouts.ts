import { Router } from 'express';
import { z } from 'zod';
import type { AuthedRequest } from '../middleware/auth.js';
import { requireAuth } from '../middleware/auth.js';
import {
  createShoutout,
  getCurrentUser,
  getShoutoutById,
  listShoutouts,
  searchUsers
} from '../services/graphService.js';

const createSchema = z.object({
  recipient: z.object({
    aadId: z.string().min(1),
    displayName: z.string().min(1),
    email: z.string().email()
  }),
  category: z.enum(['Teamwork', 'Customer Impact', 'Innovation', 'Leadership', 'Helpful', 'Other']),
  message: z.string().trim().min(1).max(500),
  gif: z
    .object({
      url: z.string().url(),
      previewUrl: z.string().url()
    })
    .optional()
});

export const shoutoutsRouter = Router();

shoutoutsRouter.use(requireAuth);

shoutoutsRouter.get('/me', async (req: AuthedRequest, res) => {
  try {
    const me = await getCurrentUser(req.accessToken!);
    res.json(me);
  } catch (error) {
    res.status(401).json({ message: 'Unable to load current user profile.' });
  }
});

shoutoutsRouter.get('/people', async (req: AuthedRequest, res) => {
  const query = (req.query.query as string) || '';
  if (query.trim().length < 2) {
    return res.json([]);
  }

  try {
    const people = await searchUsers(req.accessToken!, query.trim());
    res.json(people);
  } catch (error) {
    res.status(500).json({ message: 'Unable to search users right now.' });
  }
});

shoutoutsRouter.get('/', async (req: AuthedRequest, res) => {
  const top = Number(req.query.top || 20);
  const skip = Number(req.query.skip || 0);

  try {
    const response = await listShoutouts(req.accessToken!, top, skip);
    res.json(response);
  } catch (error) {
    res.status(500).json({ message: 'Unable to load shoutouts.' });
  }
});

shoutoutsRouter.get('/:id', async (req: AuthedRequest, res) => {
  try {
    const shoutout = await getShoutoutById(req.accessToken!, req.params.id);
    res.json(shoutout);
  } catch (error) {
    res.status(404).json({ message: 'Shoutout not found.' });
  }
});

shoutoutsRouter.post('/', async (req: AuthedRequest, res) => {
  const parsed = createSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json({ message: 'Invalid payload.', errors: parsed.error.flatten() });
  }

  try {
    const sender = await getCurrentUser(req.accessToken!);
    const shoutout = await createShoutout(req.accessToken!, parsed.data, sender);
    res.status(201).json(shoutout);
  } catch (error) {
    console.error('Create shoutout failed', error);
    res.status(500).json({
      message: 'Unable to send shoutout. Please try again.',
      code: 'SHAREPOINT_WRITE_FAILED'
    });
  }
});
