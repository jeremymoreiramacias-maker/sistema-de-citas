import type { Request, Response, NextFunction } from 'express';
import { AppointmentUseCases } from '../../application/use-cases/appointment.use-cases.js';

export class AppointmentController {
  constructor(private useCases: AppointmentUseCases) {}

  create = async (req: Request, res: Response, next: NextFunction) => {
    try { res.status(201).json({ message: 'Cita agendada correctamente.', data: await this.useCases.create(req.body) }); }
    catch (error) { next(error); }
  };
  list = async (_req: Request, res: Response, next: NextFunction) => {
    try { res.json({ data: await this.useCases.list() }); } catch (error) { next(error); }
  };
  get = async (req: Request, res: Response, next: NextFunction) => {
    try { res.json({ data: await this.useCases.get(Number(req.params.id)) }); } catch (error) { next(error); }
  };
  update = async (req: Request, res: Response, next: NextFunction) => {
    try { res.json({ message: 'Cita actualizada correctamente.', data: await this.useCases.update(Number(req.params.id), req.body) }); }
    catch (error) { next(error); }
  };
  cancel = async (req: Request, res: Response, next: NextFunction) => {
    try { res.json({ message: 'Cita cancelada correctamente.', data: await this.useCases.cancel(Number(req.params.id)) }); }
    catch (error) { next(error); }
  };
}
