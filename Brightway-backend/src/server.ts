import dotenv from 'dotenv';
import { connectToDB } from './config/index';
import app from './app';
dotenv.config(); // must be first
connectToDB()
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
