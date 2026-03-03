import express from 'express';
import { registerUser, loginUser } from '../controllers/authController';

const AuthRoute = express.Router();

AuthRoute.post('/register', registerUser);
AuthRoute.post('/login', loginUser);

export default AuthRoute;