import { Request, Response } from 'express';
import Page from '../models/page.model';

class PagesController {
    async getAllPages(req: Request, res: Response) {
        try {
            const pages = await Page.find();
            res.status(200).json(pages);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving pages', error });
        }
    }

    async getPageById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const page = await Page.findById(id);
            if (!page) {
                return res.status(404).json({ message: 'Page not found' });
            }
            res.status(200).json(page);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving page', error });
        }
    }

    async createPage(req: Request, res: Response) {
        const newPage = new Page(req.body);
        try {
            const savedPage = await newPage.save();
            res.status(201).json(savedPage);
        } catch (error) {
            res.status(400).json({ message: 'Error creating page', error });
        }
    }

    async updatePage(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const updatedPage = await Page.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedPage) {
                return res.status(404).json({ message: 'Page not found' });
            }
            res.status(200).json(updatedPage);
        } catch (error) {
            res.status(400).json({ message: 'Error updating page', error });
        }
    }

    async deletePage(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const deletedPage = await Page.findByIdAndDelete(id);
            if (!deletedPage) {
                return res.status(404).json({ message: 'Page not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting page', error });
        }
    }
}

export default new PagesController();