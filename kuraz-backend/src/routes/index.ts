import { Router } from 'express';
import servicesRoutes from './services';
import blogsRoutes from './blogs';
import destinationsRoutes from './destinations';
import pagesRoutes from './pages';

const router = Router();

router.use('/services', servicesRoutes);
router.use('/blogs', blogsRoutes);
router.use('/destinations', destinationsRoutes);
router.use('/pages', pagesRoutes);

export default router;