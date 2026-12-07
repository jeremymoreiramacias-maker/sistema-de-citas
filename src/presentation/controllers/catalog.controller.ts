import type { Request, Response, NextFunction } from 'express';
import { CatalogUseCases } from '../../application/use-cases/catalog.use-cases.js';

export class CatalogController {
  constructor(private useCases: CatalogUseCases) {}
  createPatient = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(201).json({ message: 'Paciente registrado correctamente.', data: await this.useCases.createPatient(req.body) }); }
    catch (error) { next(error); }
  };
  listDoctors = async (_req: Request, res: Response, next: NextFunction) => {
    try { res.json({ data: await this.useCases.listDoctors() }); } catch (error) { next(error); }
  };
  available = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const times = await this.useCases.listAvailableAppointments(Number(req.params.doctorId), String(req.query.date ?? ''));
      res.json({ doctorId: Number(req.params.doctorId), date: req.query.date, availableTimes: times });
    } catch (error) { next(error); }
  };
}
