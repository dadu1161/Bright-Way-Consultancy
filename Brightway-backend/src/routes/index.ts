import { Router } from 'express';
import servicesRoutes from './services';
import blogsRoutes from './blogs';
import destinationsRoutes from './destinations';
import pagesRoutes from './pages';
import bookingsRoutes from './bookings';
import applicationsRoutes from './applications';
import { getTestimonials, getTeams, getVideo, createComment } from '../controllers/legacyController';

const router = Router();

router.use('/services', servicesRoutes);
router.use('/blogs', blogsRoutes);
router.use('/news', blogsRoutes);
router.use('/destinations', destinationsRoutes);
router.use('/pages', pagesRoutes);
router.use('/bookings', bookingsRoutes);
router.use('/applications', applicationsRoutes);

router.get('/testimonials', getTestimonials);
router.get('/get_teams', getTeams);
router.get('/get_video', getVideo);
router.post('/comments', createComment);

export default router;