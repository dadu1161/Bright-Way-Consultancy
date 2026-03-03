import { Router } from 'express';
import { getAllServices, getServiceById, createService, updateService, deleteService } from '../controllers/servicesController';
import verifyToken from '../middlewares/authMiddleware';
import { verifyAdmin } from '../middlewares/verifyAdmin';

const router = Router();

router.get('/', getAllServices);
router.get('/:id', getServiceById);

router.post('/', verifyToken, verifyAdmin, createService);
router.put('/:id', verifyToken, verifyAdmin, updateService);
router.delete('/:id', verifyToken, verifyAdmin, deleteService);

export default router;