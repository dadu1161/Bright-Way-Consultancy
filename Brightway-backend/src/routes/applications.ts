import { Router } from 'express';
import { createApplication, getUserApplications } from '../controllers/applyController';
import verifyToken from '../middlewares/authMiddleware';

const router = Router();

// No file uploads here: documents are only accepted once private storage exists.
router.post('/', verifyToken, createApplication);
router.get('/', verifyToken, getUserApplications);

export default router;
