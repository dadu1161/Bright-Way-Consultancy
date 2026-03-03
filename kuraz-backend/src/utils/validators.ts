import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const validateService = [
    body('name').notEmpty().withMessage('Service name is required'),
    body('description').notEmpty().withMessage('Service description is required'),
    body('price').isNumeric().withMessage('Price must be a number'),
];

export const validateBlog = [
    body('title').notEmpty().withMessage('Blog title is required'),
    body('content').notEmpty().withMessage('Blog content is required'),
];

export const validateDestination = [
    body('name').notEmpty().withMessage('Destination name is required'),
    body('description').notEmpty().withMessage('Destination description is required'),
];

export const validatePage = [
    body('title').notEmpty().withMessage('Page title is required'),
    body('content').notEmpty().withMessage('Page content is required'),
];

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};