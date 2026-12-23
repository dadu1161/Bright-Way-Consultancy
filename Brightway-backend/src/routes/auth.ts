import express from 'express';
import { registerUser, loginUser, getMe } from '../controllers/authController';
import verifyToken from '../middlewares/authMiddleware';

const AuthRoute = express.Router();

AuthRoute.post('/register', registerUser);
AuthRoute.post('/login', loginUser);
AuthRoute.get('/me', verifyToken, getMe);

export default AuthRoute;