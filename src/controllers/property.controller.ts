import { Request, Response, NextFunction } from 'express';
import { propertyService } from '../services/property.service';

export const propertyController = {
  getAll(req: Request, res: Response, next: NextFunction): void {
    try {
      const data = propertyService.getAll();
      res.status(200).json(data);
    } catch (err) {
      next(err);
    }
  },

  create(req: Request, res: Response, next: NextFunction): void {
    try {
      const property = propertyService.create(req.body);
      res.status(201).json(property);
    } catch (err) {
      next(err);
    }
  },

  update(req: Request, res: Response, next: NextFunction): void {
    try {
      const property = propertyService.update(req.params.id, req.body);
      res.status(200).json(property);
    } catch (err) {
      next(err);
    }
  },

  patchStatus(req: Request, res: Response, next: NextFunction): void {
    try {
      const property = propertyService.patchStatus(req.params.id, req.body);
      res.status(200).json(property);
    } catch (err) {
      next(err);
    }
  },
};
