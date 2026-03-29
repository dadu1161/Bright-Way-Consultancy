import request from 'supertest';
import app from '../../src/app';

describe('Services Routes', () => {
    let token: string;

    beforeAll(async () => {
        const user = { username: 'admin', email: 'admin@test.com', password: 'password' };
        await request(app).post('/api/auth/register').send(user);
        const loginResp = await request(app).post('/api/auth/login').send(user);
        token = loginResp.body.token;
    });

    it('should get all services', async () => {
        const response = await request(app).get('/api/services');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should create a new service', async () => {
        const newService = {
            name: 'Test Service',
            description: 'This is a test service',
            price: 100,
            isAdmin: true,
        };
        const response = await request(app)
            .post('/api/services')
            .set('Authorization', `Bearer ${token}`)
            .send(newService);
        expect(response.status).toBe(201);
        expect(response.body.name).toBe(newService.name);
    });

    it('should get a service by id', async () => {
        const response = await request(app).get('/api/services/1'); // Replace with a valid ID
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('name');
    });

    it('should update a service by id', async () => {
        const updatedService = {
            name: 'Updated Service',
            description: 'This is an updated test service',
            price: 150,
            isAdmin: true,
        };
        const response = await request(app)
            .put('/api/services/1')
            .set('Authorization', `Bearer ${token}`)
            .send(updatedService); // Replace with a valid ID
        expect(response.status).toBe(200);
        expect(response.body.name).toBe(updatedService.name);
    });

    it('should delete a service by id', async () => {
        const response = await request(app)
            .delete('/api/services/1')
            .set('Authorization', `Bearer ${token}`); // Replace with a valid ID
        expect(response.status).toBe(204);
    });
});