import { Router } from 'express';
import { getAllServices, getServiceById, createService, updateService, deleteService } from '../controllers/servicesController';
import verifyToken from '../middlewares/authMiddleware';
import { requireRole } from '../middlewares/requireRole';

const router = Router();

router.get('/', getAllServices);
router.get('/:id', getServiceById);

router.post('/', verifyToken, requireRole('admin'), createService);
router.put('/:id', verifyToken, requireRole('admin'), updateService);
router.delete('/:id', verifyToken, requireRole('admin'), deleteService);

export default router;