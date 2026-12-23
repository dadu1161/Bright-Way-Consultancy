import { Request, Response, NextFunction } from 'express';
import { logError } from '../utils/logger';

/** Router fall-through for unknown paths. */
export const notFoundHandler = (_req: Request, res: Response) => {
  res.status(404).json({ message: 'Not found' });
};

/**
 * Last middleware in the chain. Clients only ever get { message }.
 * Only errors that opt in to being public (body-parser errors, our CORS rejection)
 * keep their own 4xx message. Everything else becomes a generic 500.
 */
const errorHandler = (err: any, req: Request, res: Response, _next: NextFunction) => {
  const status: number = err?.status || err?.statusCode || 500;
  const isPublic = status >= 400 && status < 500 && err?.expose === true;

  if (!isPublic) logError(`${req.method} ${req.originalUrl}`, err);

  if (isPublic) {
    return res.status(status).json({ message: String(err.message || 'Bad request') });
  }
  return res.status(500).json({ message: 'Internal Server Error' });
};

export default errorHandler;
