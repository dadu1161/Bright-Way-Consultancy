import { Router } from 'express';
import servicesRoutes from './services';
import blogsRoutes from './blogs';
import destinationsRoutes from './destinations';
import pagesRoutes from './pages';
import bookingsRoutes from './bookings';

const router = Router();

router.use('/services', servicesRoutes);
router.use('/blogs', blogsRoutes);
router.use('/destinations', destinationsRoutes);
router.use('/pages', pagesRoutes);
router.use('/bookings', bookingsRoutes);

export default router;