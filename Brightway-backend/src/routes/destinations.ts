import { Router } from 'express';
import DestinationsController from '../controllers/destinationsController';
import verifyToken from '../middlewares/authMiddleware';
import { requireRole } from '../middlewares/requireRole';

const destinationRouter = Router();

destinationRouter.get('/', (req, res) => DestinationsController.getAllDestinations(req, res));
destinationRouter.get('/:id', (req, res) => DestinationsController.getDestinationById(req, res));

destinationRouter.post('/', verifyToken, requireRole('admin'), (req, res) => DestinationsController.createDestination(req, res));
destinationRouter.put('/:id', verifyToken, requireRole('admin'), (req, res) => DestinationsController.updateDestination(req, res));
destinationRouter.delete('/:id', verifyToken, requireRole('admin'), (req, res) => DestinationsController.deleteDestination(req, res));

export default destinationRouter;