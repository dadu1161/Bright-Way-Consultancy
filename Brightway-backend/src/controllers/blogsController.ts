import { logError } from '../utils/logger';
import { Request, Response } from 'express';
import Blog from '../models/blog.model';

export const getAllBlogs = async (req: Request, res: Response) => {
    try {
        const blogs = await Blog.find();
        res.status(200).json(blogs);
    } catch (error) {
        logError('Error fetching blogs', error);
        res.status(500).json({ message: 'Error fetching blogs' });
    }
};

export const getBlogById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json(blog);
    } catch (error) {
        logError('Error fetching blog', error);
        res.status(500).json({ message: 'Error fetching blog' });
    }
};

export const createBlog = async (req: Request, res: Response) => {
    const newBlog = new Blog(req.body);
    try {
        const savedBlog = await newBlog.save();
        res.status(201).json(savedBlog);
    } catch (error) {
        logError('Error creating blog', error);
        res.status(400).json({ message: 'Error creating blog' });
    }
};

export const updateBlog = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedBlog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json(updatedBlog);
    } catch (error) {
        logError('Error updating blog', error);
        res.status(400).json({ message: 'Error updating blog' });
    }
};

export const deleteBlog = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const deletedBlog = await Blog.findByIdAndDelete(id);
        if (!deletedBlog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.status(200).json({ message: 'Blog deleted successfully' });
    } catch (error) {
        logError('Error deleting blog', error);
        res.status(500).json({ message: 'Error deleting blog' });
    }
};