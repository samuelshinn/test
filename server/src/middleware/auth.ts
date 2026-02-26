import type { NextFunction, Request, Response } from 'express';

export interface AuthedRequest extends Request {
  accessToken?: string;
}

export const requireAuth = (req: AuthedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Missing or invalid bearer token.' });
  }

  req.accessToken = authHeader.slice('Bearer '.length).trim();

  if (!req.accessToken) {
    return res.status(401).json({ message: 'Empty bearer token.' });
  }

  next();
};
