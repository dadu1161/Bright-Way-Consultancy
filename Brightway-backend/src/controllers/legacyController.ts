import { Request, Response } from 'express';
import Booking from '../models/booking.model';

const TESTIMONIALS = [
  { full_name: 'Sara M.', profession: 'MS Data Science — Germany', photo: 'https://i.pravatar.cc/150?img=5', message: 'Brightway guided me from program shortlisting to visa approval. I received my TU Munich offer within three months!' },
  { full_name: 'Daniel T.', profession: 'MBA — Canada', photo: 'https://i.pravatar.cc/150?img=12', message: 'The team helped me craft a strong SOP and prepare for my visa interview. Highly professional and responsive.' },
  { full_name: 'Hanna K.', profession: 'BSc Engineering — UK', photo: 'https://i.pravatar.cc/150?img=9', message: 'From IELTS prep advice to scholarship applications, Brightway supported every step of my journey abroad.' },
  { full_name: 'Michael A.', profession: 'PhD — USA', photo: 'https://i.pravatar.cc/150?img=15', message: 'Their document review and university matching tools saved me weeks of research. I got into my dream program.' },
];

const TEAMS = [
  { id: 1, f_name: 'Eden', m_name: 'Bekele', profession: 'Lead Counselor', photo: 'https://i.pravatar.cc/300?img=32' },
  { id: 2, f_name: 'Samuel', m_name: 'Tadesse', profession: 'Visa Specialist', photo: 'https://i.pravatar.cc/300?img=33' },
  { id: 3, f_name: 'Meron', m_name: 'Haile', profession: 'Scholarship Advisor', photo: 'https://i.pravatar.cc/300?img=45' },
  { id: 4, f_name: 'James', m_name: 'Wilson', profession: 'US Admissions', photo: 'https://i.pravatar.cc/300?img=52' },
];

export const getTestimonials = (_req: Request, res: Response) => {
  res.status(200).json(TESTIMONIALS);
};

export const getTeams = (_req: Request, res: Response) => {
  res.status(200).json(TEAMS);
};

export const getVideo = (_req: Request, res: Response) => {
  res.status(200).json({
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    title: 'Brightway Consultancy — Study Abroad Overview',
  });
};

export const createComment = async (req: Request, res: Response) => {
  try {
    const { fullName, phoneNo, phone, email, message } = req.body;
    if (!fullName || !email || !message) {
      return res.status(400).json({ message: 'Full name, email, and message are required' });
    }
    const booking = await Booking.create({
      fullName,
      email,
      phone: phoneNo || phone || 'Not provided',
      message,
    });
    return res.status(201).json({ message: 'Message received successfully', id: booking._id });
  } catch (error) {
    console.error('Error saving comment:', error);
    return res.status(500).json({ message: 'Failed to save message' });
  }
};
