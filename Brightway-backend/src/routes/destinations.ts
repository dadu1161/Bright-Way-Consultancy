import { Router } from 'express';
import DestinationsController from '../controllers/destinationsController';
import verifyToken from '../middlewares/authMiddleware';
import { verifyAdmin } from '../middlewares/verifyAdmin';

const destinationRouter = Router();

destinationRouter.get('/', (req, res) => DestinationsController.getAllDestinations(req, res));
destinationRouter.get('/:id', (req, res) => DestinationsController.getDestinationById(req, res));

destinationRouter.post('/', verifyToken, verifyAdmin, (req, res) => DestinationsController.createDestination(req, res));
destinationRouter.put('/:id', verifyToken, verifyAdmin, (req, res) => DestinationsController.updateDestination(req, res));
destinationRouter.delete('/:id', verifyToken, verifyAdmin, (req, res) => DestinationsController.deleteDestination(req, res));

export default destinationRouter;