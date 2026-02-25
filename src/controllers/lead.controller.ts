import { Request, Response, NextFunction } from 'express';
import { leadService } from '../services/lead.service';

export const leadController = {
  getAll(req: Request, res: Response, next: NextFunction): void {
    try {
      const data = leadService.getAll();
      res.status(200).json(data);
    } catch (err) {
      next(err);
    }
  },

  getById(req: Request, res: Response, next: NextFunction): void {
    try {
      const lead = leadService.getById(req.params.id);
      res.status(200).json(lead);
    } catch (err) {
      next(err);
    }
  },

  create(req: Request, res: Response, next: NextFunction): void {
    try {
      const lead = leadService.create(req.body);
      res.status(201).json(lead);
    } catch (err) {
      next(err);
    }
  },

  addInteraction(req: Request, res: Response, next: NextFunction): void {
    try {
      const lead = leadService.addInteraction(req.params.id, req.body);
      res.status(201).json(lead);
    } catch (err) {
      next(err);
    }
  },

  patchStatus(req: Request, res: Response, next: NextFunction): void {
    try {
      const lead = leadService.patchStatus(req.params.id, req.body);
      res.status(200).json(lead);
    } catch (err) {
      next(err);
    }
  },
};
