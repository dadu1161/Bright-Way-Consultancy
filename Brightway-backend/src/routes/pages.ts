import { Router } from 'express';
import PagesController from '../controllers/pagesController';
import verifyToken from '../middlewares/authMiddleware';
import { requireRole } from '../middlewares/requireRole';

const router = Router();

router.get('/', (req, res) => PagesController.getAllPages(req, res));
router.get('/:id', (req, res) => PagesController.getPageById(req, res));

// protected routes - only admins
router.post('/', verifyToken, requireRole('admin'), (req, res) => PagesController.createPage(req, res));
router.put('/:id', verifyToken, requireRole('admin'), (req, res) => PagesController.updatePage(req, res));
router.delete('/:id', verifyToken, requireRole('admin'), (req, res) => PagesController.deletePage(req, res));

export default router;