import mongoose from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { AppConfig } from './env';

/** Call once at startup, after the config has been validated. Nothing runs at import time. */
export function configureCloudinary(config: AppConfig): void {
  if (!config.cloudinary) return; // not configured, nothing uses it yet
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
  });
}

/** Throws on failure so the process can exit instead of serving requests with no database. */
export async function connectToDB(mongoUri: string): Promise<void> {
  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB...');
}
