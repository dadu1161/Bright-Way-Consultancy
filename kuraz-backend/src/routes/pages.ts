import { Router } from 'express';
import PagesController from '../controllers/pagesController';
import verifyToken from '../middlewares/authMiddleware';
import { verifyAdmin } from '../middlewares/verifyAdmin';

const router = Router();

router.get('/', (req, res) => PagesController.getAllPages(req, res));
router.get('/:id', (req, res) => PagesController.getPageById(req, res));

// protected routes - only admins
router.post('/', verifyToken, verifyAdmin, (req, res) => PagesController.createPage(req, res));
router.put('/:id', verifyToken, verifyAdmin, (req, res) => PagesController.updatePage(req, res));
router.delete('/:id', verifyToken, verifyAdmin, (req, res) => PagesController.deletePage(req, res));

export default router;