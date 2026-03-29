import { Request, Response, NextFunction } from 'express';

const ADMIN_ID = process.env.ADMIN_ID || 'YOUR_ADMIN_ID';

export const verifyAdmin = (req: Request, res: Response, next: NextFunction) => {
  // allow if an explicit isAdmin flag is present (set by earlier auth middleware)
  if (req.body && (req.body.isAdmin === true || req.body.isAdmin === 'true')) {
    return next();
  }

  // otherwise check userId against configured ADMIN_ID
  const userId = req.body && req.body.userId;
  if (userId && userId === ADMIN_ID) {
    return next();
  }

  return res.status(403).json({ message: 'Admin only' });
};