import express from 'express';
import request from 'supertest';
import errorHandler from '../../src/middlewares/errorHandler';
import { createApp } from '../../src/app';

jest.mock('../../src/models/user.model', () => ({
  __esModule: true,
  default: { findOne: jest.fn(), create: jest.fn() },
}));
import User from '../../src/models/user.model';

const LEAK = 'mongodb+srv://admin:hunter2@cluster0.example.mongodb.net/db';

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  process.env.JWT_SECRET = 'a-very-long-test-secret-0123456789abcdef';
  process.env.MONGO_URI = 'mongodb://localhost/test';
  process.env.CLIENT_ORIGIN = 'http://localhost:5173';
});
afterAll(() => jest.restoreAllMocks());

describe('error handling does not leak internals', () => {
  it('handler returns only a generic message for unexpected errors and logs them server-side', async () => {
    const app = express();
    app.get('/boom', () => {
      throw new Error(`connect failed ${LEAK}`);
    });
    app.use(errorHandler);
    const res = await request(app).get('/boom');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal Server Error' });
    expect(JSON.stringify(res.body)).not.toContain('hunter2');
    expect(console.error).toHaveBeenCalled();
  });

  it('handler never exposes stack traces, even for errors carrying a status code', async () => {
    const app = express();
    app.get('/teapot', () => {
      const e: any = new Error('internal detail');
      e.statusCode = 418;
      throw e;
    });
    app.use(errorHandler);
    const res = await request(app).get('/teapot');
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal Server Error' });
  });

  it('a database failure in login returns a generic body, not the driver error', async () => {
    (User.findOne as jest.Mock).mockRejectedValue(new Error(`MongoServerSelectionError ${LEAK}`));
    const app = createApp({ corsOrigins: ['http://localhost:5173'] });
    const res = await request(app).post('/api/auth/login').send({ email: 'a@b.co', password: 'password123' });
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Error logging in' });
    expect(JSON.stringify(res.body)).not.toMatch(/hunter2|mongodb|stack/i);
  });

  it('a database failure in register returns a generic body', async () => {
    (User.findOne as jest.Mock).mockRejectedValue(new Error(LEAK));
    const app = createApp({ corsOrigins: ['http://localhost:5173'] });
    const res = await request(app).post('/api/auth/register').send({ username: 'u', email: 'a@b.co', password: 'password123' });
    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Error registering user' });
  });

  it('malformed JSON gets a safe 400, not a stack trace', async () => {
    const app = createApp({ corsOrigins: ['http://localhost:5173'] });
    const res = await request(app).post('/api/auth/login').set('Content-Type', 'application/json').send('{bad json');
    expect(res.status).toBe(400);
    expect(Object.keys(res.body)).toEqual(['message']);
    expect(JSON.stringify(res.body)).not.toContain('node_modules');
  });
});
