import request from 'supertest';
import { createApp } from '../../src/app';

const app = createApp({ corsOrigins: ['http://localhost:5173', 'https://brightway.example'] });

describe('CORS allowlist', () => {
  it('allows a listed origin', async () => {
    const res = await request(app).get('/api/does-not-exist').set('Origin', 'http://localhost:5173');
    expect(res.status).toBe(404); // reached the router, so CORS let it through
    expect(res.headers['access-control-allow-origin']).toBe('http://localhost:5173');
  });

  it('rejects an unlisted origin with a safe message and no CORS headers', async () => {
    const res = await request(app).get('/api/does-not-exist').set('Origin', 'https://evil.example');
    expect(res.status).toBe(403);
    expect(res.body).toEqual({ message: 'Origin not allowed' });
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('does not reflect arbitrary origins and does not enable credentials', async () => {
    const res = await request(app).get('/api/does-not-exist').set('Origin', 'http://localhost:5173');
    expect(res.headers['access-control-allow-credentials']).toBeUndefined();
  });

  it('allows requests with no Origin header (non-browser clients)', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
  });
});
