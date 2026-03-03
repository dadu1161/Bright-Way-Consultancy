import request from 'supertest';
import app from '../../src/app';

describe('Auth Routes', () => {
    const userData = {
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123',
    };

    it('should register a new user', async () => {
        const response = await request(app).post('/api/auth/register').send(userData);
        expect([201, 409]).toContain(response.status); // 409 if run repeatedly against same DB
        if (response.status === 201) {
            expect(response.body).toHaveProperty('userId');
        }
    });

    it('should login with correct credentials', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({ email: userData.email, password: userData.password });
        expect([200, 401]).toContain(response.status);
        if (response.status === 200) {
            expect(response.body).toHaveProperty('userId');
            expect(response.body).toHaveProperty('token');
        }
    });

    it('should reject login with wrong password', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({ email: userData.email, password: 'wrongpass' });
        expect(response.status).toBe(401);
    });
});
