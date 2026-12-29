import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import routes from './routes/index';
import AuthRoute from './routes/auth';
import errorHandler, { notFoundHandler } from './middlewares/errorHandler';
import dotenv from "dotenv";

dotenv.config();

export interface AppOptions {
  corsOrigins: string[];
}

export function createApp({ corsOrigins }: AppOptions) {
  const app = express();

  app.use(
    cors({
      origin(origin, callback) {
        // No Origin header = non-browser client (curl, server-to-server). CORS does not apply.
        if (!origin || corsOrigins.includes(origin)) return callback(null, true);
        const err: any = new Error('Origin not allowed');
        err.status = 403;
        err.expose = true;
        return callback(err);
      },
      credentials: false,
    })
  );
  app.use(express.json());
  app.use(cookieParser());

  app.use('/api/auth', AuthRoute);
  app.use('/api', routes);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
