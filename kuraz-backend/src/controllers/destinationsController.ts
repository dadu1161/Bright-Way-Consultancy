import { Request, Response } from 'express';
import Destination from '../models/destination.model';

class DestinationsController {
    // Get all destinations
    async getAllDestinations(req: Request, res: Response) {
        try {
            const destinations = await Destination.find();
            res.status(200).json(destinations);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching destinations', error });
        }
    }

    // Get a single destination by ID
    async getDestinationById(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const destination = await Destination.findById(id);
            if (!destination) {
                return res.status(404).json({ message: 'Destination not found' });
            }
            res.status(200).json(destination);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching destination', error });
        }
    }

    // Create a new destination
    async createDestination(req: Request, res: Response) {
        const newDestination = new Destination(req.body);
        try {
            const savedDestination = await newDestination.save();
            res.status(201).json(savedDestination);
        } catch (error) {
            res.status(400).json({ message: 'Error creating destination', error });
        }
    }

    // Update an existing destination
    async updateDestination(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const updatedDestination = await Destination.findByIdAndUpdate(id, req.body, { new: true });
            if (!updatedDestination) {
                return res.status(404).json({ message: 'Destination not found' });
            }
            res.status(200).json(updatedDestination);
        } catch (error) {
            res.status(400).json({ message: 'Error updating destination', error });
        }
    }

    // Delete a destination
    async deleteDestination(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const deletedDestination = await Destination.findByIdAndDelete(id);
            if (!deletedDestination) {
                return res.status(404).json({ message: 'Destination not found' });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ message: 'Error deleting destination', error });
        }
    }
}

export default new DestinationsController();