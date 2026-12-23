import { logError } from '../utils/logger';
import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.model';
import { getJwtSecret } from '../config/env';
import { AuthRequest } from '../middlewares/authMiddleware';

const JWT_EXPIRES_IN = '1h';

// Rejects missing values and non-strings (for example {"$ne": null}).
const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;
    if (!isText(username) || !isText(email) || !isText(password)) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(409).json({ message: 'User already exists' });
    
    //hash password

    const salt = await bcrypt.genSalt(12);
    const hashPassword = await bcrypt.hash(password, salt);

    // Role is never taken from the request: every self-registered account is a student.
    const createNewUser = {
      username,
      email,
      password: hashPassword,
      role: 'student'
    }
    
    const registerNewUser = await User.create(createNewUser);

    return res.status(201).json({ 
      message: 'User registered',
      userId: registerNewUser._id });

  } catch (error) {
    logError('Error registering user', error);
    return res.status(500).json({ message: 'Error registering user' });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!isText(email) || !isText(password)) return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    // ✅ Generate JWT
    const token = jwt.sign({ userId: user._id }, getJwtSecret(), { expiresIn: JWT_EXPIRES_IN });

    return res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    logError('Error logging in', error);
    return res.status(500).json({ message: 'Error logging in' });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const user = await User.findById((req as AuthRequest).userId);
    if (!user) return res.status(401).json({ message: 'Account no longer exists' });
    return res.status(200).json({ id: user._id, username: user.username, email: user.email, role: user.role });
  } catch (error) {
    logError('Error loading account', error);
    return res.status(500).json({ message: 'Error loading account' });
  }
};
