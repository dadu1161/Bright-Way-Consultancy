import { Router } from 'express';
import multer from 'multer';
import { createApplication, getUserApplications } from '../controllers/applyController';
import verifyToken from '../middlewares/authMiddleware';

const router = Router();

// Use memory storage for the prototype to keep it simple and database-only
const storage = multer.memoryStorage();
const upload = multer({ storage });

const uploadFields = upload.fields([
  { name: 'passportFile', maxCount: 1 },
  { name: 'transcriptFile', maxCount: 1 }
]);

// Protected routes
router.post('/', uploadFields, verifyToken, createApplication);
router.get('/', verifyToken, getUserApplications);

export default router;
