import { Router } from 'express';
import { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog } from '../controllers/blogsController';
import verifyToken from '../middlewares/authMiddleware';
import { verifyAdmin } from '../middlewares/verifyAdmin';

const blogRouter = Router();

// Public routes
blogRouter.get('/', getAllBlogs);
blogRouter.get('/:id', getBlogById);

// Protected routes (admin only)
blogRouter.post('/', verifyToken, verifyAdmin, createBlog);
blogRouter.put('/:id', verifyToken, verifyAdmin, updateBlog);
blogRouter.delete('/:id', verifyToken, verifyAdmin, deleteBlog);

export default blogRouter;