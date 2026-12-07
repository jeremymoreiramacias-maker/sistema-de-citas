import { z } from 'zod';
import { AppError } from '../errors.js';

const patientSchema = z.object({
  fullName: z.string().trim().min(3).max(120),
  identification: z.string().trim().min(5).max(30),
  phone: z.string().trim().min(7).max(20),
  email: z.string().email()
});

export class CatalogUseCases {
  constructor(private repository: any) {}

  async createPatient(input: unknown) {
    const parsed = patientSchema.safeParse(input);

    if (!parsed.success) {
      throw new AppError(400, 'Datos del paciente inválidos.');
    }

    return this.repository.createPatient(parsed.data);
  }

  async listDoctors() {
    return this.repository.listDoctors();
  }

  async listAvailableAppointments(doctorId: number, date: string) {
    if (
      !Number.isInteger(doctorId) ||
      doctorId <= 0 ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date)
    ) {
      throw new AppError(
        400,
        'Debe indicar un médico y una fecha válida (AAAA-MM-DD).'
      );
    }

    return this.repository.listAvailableAppointments(doctorId, date);
  }
}