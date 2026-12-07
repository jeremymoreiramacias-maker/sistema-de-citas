import { describe, it, expect, vi } from 'vitest';
import { AppointmentUseCases } from '../src/application/use-cases/appointment.use-cases.js';

const futureDate = () => new Date(Date.now() + 86400000).toISOString().slice(0, 19).replace('T', ' ');
const validInput = () => ({ patientId: 1, doctorId: 1, appointmentDate: futureDate(), reason: 'Consulta general' });

function makeRepository() {
  return {
    patientExists: vi.fn().mockResolvedValue(true),
    doctorExists: vi.fn().mockResolvedValue(true),
    hasScheduleConflict: vi.fn().mockResolvedValue(false),
    create: vi.fn(async (data) => ({ id: 1, ...data, status: 'AGENDADA' })),
    findAll: vi.fn().mockResolvedValue([]),
    findById: vi.fn().mockResolvedValue({ id: 1, ...validInput(), status: 'AGENDADA' }),
    update: vi.fn(async (id, data) => ({ id, ...data, status: 'AGENDADA' })),
    cancel: vi.fn().mockResolvedValue({ id: 1, status: 'CANCELADA' })
  };
}

describe('AppointmentUseCases', () => {
  it('agenda una cita válida', async () => {
    const repo = makeRepository();
    const result = await new AppointmentUseCases(repo).create(validInput());
    expect(result.id).toBe(1);
    expect(repo.create).toHaveBeenCalledOnce();
  });

  it('rechaza datos inválidos', async () => {
    const useCases = new AppointmentUseCases(makeRepository());
    await expect(useCases.create({ patientId: -1 })).rejects.toMatchObject({ statusCode: 400 });
  });

  it('rechaza un paciente inexistente', async () => {
    const repo = makeRepository();
    repo.patientExists.mockResolvedValue(false);
    await expect(new AppointmentUseCases(repo).create(validInput())).rejects.toMatchObject({ statusCode: 404 });
  });

  it('rechaza un horario ocupado', async () => {
    const repo = makeRepository();
    repo.hasScheduleConflict.mockResolvedValue(true);
    await expect(new AppointmentUseCases(repo).create(validInput())).rejects.toMatchObject({ statusCode: 409 });
  });

  it('devuelve error cuando la cita no existe', async () => {
    const repo = makeRepository();
    repo.findById.mockResolvedValue(null);
    await expect(new AppointmentUseCases(repo).get(99)).rejects.toMatchObject({ statusCode: 404 });
  });
});
