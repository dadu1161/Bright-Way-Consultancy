import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const connectToDB = async () => {

  try {
    const res = await mongoose.connect(process.env.MONGO_URI!);
    if (res) {
      console.log('Connected to MongoDB...');
    }
  } catch (error) {
    console.log(error);
  }

  // const MONGO_URI = process.env.MONGO_URI;
  // if (!MONGO_URI) {
  //   throw new Error('MongoDB connection string is not defined. Set MONGO_URI in your .env');
  // };
  // console.log('Connected to MongoDB...');


};