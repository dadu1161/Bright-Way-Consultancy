import { logError } from '../utils/logger';
import { Request, Response } from 'express';
import Service from '../models/service.model';

export const getAllServices = async (req: Request, res: Response) => {
    try {
        const services = await Service.find();
        res.status(200).json(services);
    } catch (error) {
        logError('Error fetching services', error);
        res.status(500).json({ message: 'Error fetching services' });
    }
};

export const getServiceById = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const service = await Service.findById(id);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }
        res.status(200).json(service);
    } catch (error) {
        logError('Error fetching service', error);
        res.status(500).json({ message: 'Error fetching service' });
    }
};

export const createService = async (req: Request, res: Response) => {
    const newService = new Service(req.body);
    try {
        const savedService = await newService.save();
        res.status(201).json(savedService);
    } catch (error) {
        logError('Error creating service', error);
        res.status(400).json({ message: 'Error creating service' });
    }
};

export const updateService = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const updatedService = await Service.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedService) {
            return res.status(404).json({ message: 'Service not found' });
        }
        res.status(200).json(updatedService);
    } catch (error) {
        logError('Error updating service', error);
        res.status(400).json({ message: 'Error updating service' });
    }
};

export const deleteService = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const deletedService = await Service.findByIdAndDelete(id);
        if (!deletedService) {
            return res.status(404).json({ message: 'Service not found' });
        }
        res.status(200).json({ message: 'Service deleted successfully' });
    } catch (error) {
        logError('Error deleting service', error);
        res.status(500).json({ message: 'Error deleting service' });
    }
};