import { z } from 'zod';
import { AppError } from '../errors.js';
import type { AppointmentInput } from '../../persistence/repositories/appointment.repository.js';

const appointmentSchema = z.object({
  patientId: z.number().int().positive(),
  doctorId: z.number().int().positive(),
  appointmentDate: z.string().min(16),
  reason: z.string().trim().min(5).max(500)
});

export class AppointmentUseCases {
  constructor(private repository: any) {}

  async create(input: unknown) {
    const parsed = appointmentSchema.safeParse(input);
    if (!parsed.success) throw new AppError(400, 'Datos de la cita inválidos.');
    const data = parsed.data as AppointmentInput;
    if (new Date(data.appointmentDate).getTime() <= Date.now()) {
      throw new AppError(400, 'La fecha de la cita debe ser futura.');
    }
    if (!(await this.repository.patientExists(data.patientId))) {
      throw new AppError(404, 'El paciente indicado no existe.');
    }
    if (!(await this.repository.doctorExists(data.doctorId))) {
      throw new AppError(404, 'El médico indicado no existe.');
    }
    if (await this.repository.hasScheduleConflict(data.doctorId, data.appointmentDate)) {
      throw new AppError(409, 'El médico ya tiene una cita en ese horario.');
    }
    return this.repository.create(data);
  }

  async list() {
    return this.repository.findAll();
  }

  async get(id: number) {
    const appointment = await this.repository.findById(id);
    if (!appointment) throw new AppError(404, 'Cita no encontrada.');
    return appointment;
  }

  async update(id: number, input: unknown) {
    const parsed = appointmentSchema.partial().safeParse(input);
    if (!parsed.success || Object.keys(parsed.data ?? {}).length === 0) {
      throw new AppError(400, 'Debe enviar al menos un campo válido para actualizar.');
    }
    const current = await this.get(id);
    const data = { ...current, ...parsed.data };
    if (new Date(data.appointmentDate).getTime() <= Date.now()) {
      throw new AppError(400, 'La fecha de la cita debe ser futura.');
    }
    if (!(await this.repository.patientExists(data.patientId))) {
      throw new AppError(404, 'El paciente indicado no existe.');
    }
    if (!(await this.repository.doctorExists(data.doctorId))) {
      throw new AppError(404, 'El médico indicado no existe.');
    }
    if (await this.repository.hasScheduleConflict(data.doctorId, data.appointmentDate, id)) {
      throw new AppError(409, 'El médico ya tiene una cita en ese horario.');
    }
    return this.repository.update(id, data);
  }

  async cancel(id: number) {
    const current = await this.get(id);
    if (current.status === 'CANCELADA') throw new AppError(409, 'La cita ya está cancelada.');
    return this.repository.cancel(id);
  }
}
