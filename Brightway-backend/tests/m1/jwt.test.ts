import express from 'express';
import request from 'supertest';
import jwt from 'jsonwebtoken';
import { verifyToken } from '../../src/middlewares/authMiddleware';
import { resetConfigCache } from '../../src/config/env';

const SECRET = 'a-very-long-test-secret-0123456789abcdef';

beforeAll(() => {
  process.env.MONGO_URI = 'mongodb://localhost/test';
  process.env.JWT_SECRET = SECRET;
  process.env.CLIENT_ORIGIN = 'http://localhost:5173';
  resetConfigCache();
});

const app = express();
app.get('/protected', verifyToken, (req: any, res) => res.json({ userId: req.userId }));

describe('JWT verification', () => {
  it('accepts a token signed with the configured secret', async () => {
    const token = jwt.sign({ userId: 'u1' }, SECRET, { expiresIn: '1h' });
    const res = await request(app).get('/protected').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.userId).toBe('u1');
  });

  it('rejects a token signed with the old public fallback secret', async () => {
    const forged = jwt.sign({ userId: 'attacker' }, 'supersecretkey', { expiresIn: '1h' });
    const res = await request(app).get('/protected').set('Authorization', `Bearer ${forged}`);
    expect(res.status).toBe(401);
  });

  it('rejects missing and expired tokens', async () => {
    expect((await request(app).get('/protected')).status).toBe(401);
    const expired = jwt.sign({ userId: 'u1' }, SECRET, { expiresIn: -10 });
    expect((await request(app).get('/protected').set('Authorization', `Bearer ${expired}`)).status).toBe(401);
  });
});
