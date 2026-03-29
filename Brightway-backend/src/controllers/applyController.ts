import { Request, Response } from 'express';
import applying from '../models/apply.model';

export const createBooking = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, message } = req.body;

    if (!fullName || !email || !phone) {
      return res
        .status(400)
        .json({ message: 'fullName, email and phone are required' });
    }

    const booking = await applying.create({ fullName, email, phone, message });

    // For now we just store it in MongoDB.
    // Later you can add email notifications or an admin UI.

    return res.status(201).json({
      message: 'applying request received',
      applyingId: applying._id,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error applying', error });
  }
};

