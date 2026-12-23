import { Router } from 'express';
import { getAllBlogs, getBlogById, createBlog, updateBlog, deleteBlog } from '../controllers/blogsController';
import verifyToken from '../middlewares/authMiddleware';
import { requireRole } from '../middlewares/requireRole';

const blogRouter = Router();

// Public routes
blogRouter.get('/', getAllBlogs);
blogRouter.get('/:id', getBlogById);

// Protected routes (admin only)
blogRouter.post('/', verifyToken, requireRole('admin'), createBlog);
blogRouter.put('/:id', verifyToken, requireRole('admin'), updateBlog);
blogRouter.delete('/:id', verifyToken, requireRole('admin'), deleteBlog);

export default blogRouter;