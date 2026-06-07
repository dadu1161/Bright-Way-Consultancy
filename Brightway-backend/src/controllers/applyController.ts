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
    } = req.body;

    if (!fullName || !email || !phone) {
      return res
        .status(400)
        .json({ message: 'Full name, email and phone are required' });
    }

    const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;
    const passportFile = files?.['passportFile']?.[0];
    const transcriptFile = files?.['transcriptFile']?.[0];
    const passportPath = passportFile?.path || passportFile?.originalname || '';
    const transcriptPath = transcriptFile?.path || transcriptFile?.originalname || '';

    const application = await Applying.create({
      userId,
      fullName,
      email,
      phone,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      highestEducationLevel: highestEducation,
      major: fieldOfStudy,
      cgpa: cgpa ? Number(cgpa) : undefined,
      passport: passportPath || 'mock_passport_path.pdf',
      transcript: transcriptPath || 'mock_transcript_path.pdf',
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
    return res
      .status(500)
      .json({ message: 'Error submitting application', error });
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
    return res
      .status(500)
      .json({ message: 'Error retrieving applications', error });
  }
};
