import { logError } from '../utils/logger';
import { Request, Response } from 'express';
import Applying from '../models/apply.model';
import { AuthRequest } from '../middlewares/authMiddleware';

export const createApplication = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthRequest).userId;
    if (!userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    const {
      fullName,
      email,
      phone,
      dateOfBirth,
      highestEducation,
      fieldOfStudy,
      cgpa,
      desiredCountry,
      desiredProgram,
      programId,
      programName,
      universityName,
    } = req.body;

    if (!fullName || !email || !phone) {
      return res
        .status(400)
        .json({ message: 'Full name, email and phone are required' });
    }

    const application = await Applying.create({
      userId,
      fullName,
      email,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      highestEducationLevel: highestEducation,
      major: fieldOfStudy,
      cgpa: cgpa ? Number(cgpa) : undefined,
      programId,
      programName,
      universityName,
      countryOfStudy: desiredCountry,
      desiredLevelOfStudy: desiredProgram,
    });

    // Generate a user-friendly application code from the ID
    const applicationCode = 'APP-' + application._id.toString().substring(18).toUpperCase();

    return res.status(201).json({
      message: 'Application submitted successfully',
      application,
      applicationCode,
    });
  } catch (error) {
    console.error('Error submitting application:', error);
    logError('Error submitting application', error);
    return res
      .status(500)
      .json({ message: 'Error submitting application' });
  }
};

export const getUserApplications = async (req: Request, res: Response) => {
  try {
    const userId = (req as AuthRequest).userId;
    if (!userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    const applications = await Applying.find({ userId }).sort({ createdAt: -1 });
    return res.status(200).json(applications);
  } catch (error) {
    console.error('Error retrieving applications:', error);
    logError('Error retrieving applications', error);
    return res
      .status(500)
      .json({ message: 'Error retrieving applications' });
  }
};
