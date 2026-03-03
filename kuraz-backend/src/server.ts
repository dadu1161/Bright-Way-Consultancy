import express from 'express';
import dotenv from 'dotenv';
import { connectToDB } from './config/index';
import cookieParser from 'cookie-parser';
import routes from './routes/index';
import cors from 'cors';
import AuthRoute from './routes/auth';
dotenv.config(); // must be first
connectToDB()
const PORT = process.env.PORT || 5000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', AuthRoute);
app.use('/api', routes);

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});