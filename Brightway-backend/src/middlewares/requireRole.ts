import { Request, Response, NextFunction } from 'express';
import User, { Role } from '../models/user.model';
import { AuthRequest } from './authMiddleware';
import { logError } from '../utils/logger';

// Use after verifyToken. The role is read from the database, never from the request,
// so removing someone's role takes effect immediately.
export const requireRole =
  (...allowed: Role[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await User.findById((req as AuthRequest).userId);
      if (!user || !allowed.includes(user.role as Role)) {
        return res.status(403).json({ message: 'You do not have permission to do this' });
      }
      return next();
    } catch (error) {
      logError('Error checking permission', error);
      return res.status(500).json({ message: 'Error checking permission' });
    }
  };
