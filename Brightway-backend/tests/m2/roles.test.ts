import request from 'supertest';
import jwt from 'jsonwebtoken';
import { createApp } from '../../src/app';
import { resetConfigCache } from '../../src/config/env';
import User from '../../src/models/user.model';
import Blog from '../../src/models/blog.model';
import Applying from '../../src/models/apply.model';

const SECRET = 'test-secret-that-is-long-enough-1234567890';
const app = createApp({ corsOrigins: ['http://localhost:5173'] });
const auth = () => `Bearer ${jwt.sign({ userId: 'u1' }, SECRET)}`;
const asRole = (role: string) => jest.spyOn(User, 'findById').mockResolvedValue({ _id: 'u1', role } as any);

beforeAll(() => {
  process.env.MONGO_URI = 'mongodb://unused';
  process.env.JWT_SECRET = SECRET;
  process.env.CLIENT_ORIGIN = 'http://localhost:5173';
  resetConfigCache();
});
afterEach(() => jest.restoreAllMocks());

describe('admin routes', () => {
  const post = (body: object) => request(app).post('/api/blogs').set('Authorization', auth()).send(body);

  it.each(['student', 'staff'])('refuses %s, even with isAdmin in the body', async (role) => {
    asRole(role);
    const save = jest.spyOn(Blog.prototype, 'save');
    const res = await post({ isAdmin: true, userId: 'u1', title: 't', content: 'c', author: 'a' });
    expect(res.status).toBe(403);
    expect(save).not.toHaveBeenCalled();
  });

  it('allows an admin', async () => {
    asRole('admin');
    jest.spyOn(Blog.prototype, 'save').mockImplementation(async function (this: any) { return this; });
    const res = await post({ title: 't', content: 'c', author: 'a' });
    expect(res.status).toBe(201);
  });

  it('refuses a delete from a student', async () => {
    asRole('student');
    const remove = jest.spyOn(Blog, 'findByIdAndDelete');
    const res = await request(app).delete('/api/blogs/abc').set('Authorization', auth()).send({ isAdmin: true });
    expect(res.status).toBe(403);
    expect(remove).not.toHaveBeenCalled();
  });
});

describe('accounts', () => {
  it('ignores a role sent at registration', async () => {
    jest.spyOn(User, 'findOne').mockResolvedValue(null as any);
    const create = jest.spyOn(User, 'create').mockResolvedValue({ _id: 'u2' } as any);
    const res = await request(app).post('/api/auth/register')
      .send({ username: 'A', email: 'a@b.com', password: 'password123', role: 'admin' });
    expect(res.status).toBe(201);
    expect((create.mock.calls[0][0] as any).role).toBe('student');
  });

  it('rejects non-string login values', async () => {
    const find = jest.spyOn(User, 'findOne');
    const res = await request(app).post('/api/auth/login').send({ email: { $ne: null }, password: 'x' });
    expect(res.status).toBe(400);
    expect(find).not.toHaveBeenCalled();
  });

  it('answers 401 for a bad token so the frontend signs out', async () => {
    const res = await request(app).get('/api/auth/me').set('Authorization', 'Bearer nope');
    expect(res.status).toBe(401);
  });
});

describe('applications', () => {
  it('saves the chosen program and invents no documents', async () => {
    const create = jest.spyOn(Applying, 'create').mockImplementation(
      async (doc: any) => ({ ...doc, _id: { toString: () => '0123456789abcdef01234567' } }) as any
    );
    const res = await request(app).post('/api/applications').set('Authorization', auth()).send({
      fullName: 'A', email: 'a@b.com', phone: '0911000000',
      programId: 'b-cs', programName: 'BSc Computer Science', universityName: 'Arizona State University',
    });
    expect(res.status).toBe(201);
    const saved = create.mock.calls[0][0] as any;
    expect(saved.programName).toBe('BSc Computer Science');
    expect(saved.passport).toBeUndefined();
    expect(saved.transcript).toBeUndefined();
  });
});
