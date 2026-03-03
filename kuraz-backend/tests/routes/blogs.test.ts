import request from 'supertest';
import app from '../../src/app';

describe('Blogs Routes', () => {
    let token: string;

    beforeAll(async () => {
        const user = { username: 'admin', email: 'admin@test.com', password: 'password' };
        await request(app).post('/api/auth/register').send(user);
        const loginResp = await request(app).post('/api/auth/login').send(user);
        token = loginResp.body.token;
    });

    it('should get all blogs', async () => {
        const response = await request(app).get('/api/blogs');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    it('should get a blog by id', async () => {
        const response = await request(app).get('/api/blogs/1'); // Replace with a valid blog ID
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('title');
    });

    it('should create a new blog', async () => {
        const newBlog = {
            title: 'New Blog Title',
            content: 'Content of the new blog',
            isAdmin: true,
        };
        const response = await request(app)
            .post('/api/blogs')
            .set('Authorization', `Bearer ${token}`)
            .send(newBlog);
        expect(response.status).toBe(201);
        expect(response.body).toHaveProperty('id');
    });

    it('should update a blog by id', async () => {
        const updatedBlog = {
            title: 'Updated Blog Title',
            content: 'Updated content of the blog',
            isAdmin: true,
        };
        const response = await request(app)
            .put('/api/blogs/1')
            .set('Authorization', `Bearer ${token}`)
            .send(updatedBlog); // Replace with a valid blog ID
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('title', updatedBlog.title);
    });

    it('should delete a blog by id', async () => {
        const response = await request(app)
            .delete('/api/blogs/1')
            .set('Authorization', `Bearer ${token}`); // Replace with a valid blog ID
        expect(response.status).toBe(204);
    });
});