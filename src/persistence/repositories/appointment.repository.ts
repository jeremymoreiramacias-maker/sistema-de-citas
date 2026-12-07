import { pool } from '../../database/pool.js';

export interface AppointmentInput {
  patientId: number;
  doctorId: number;
  appointmentDate: string;
  reason: string;
}

export interface AppointmentRecord extends AppointmentInput {
  id: number;
  status: 'AGENDADA' | 'CANCELADA';
  createdAt?: string;
}

export class AppointmentRepository {
  async create(data: AppointmentInput): Promise<AppointmentRecord> {
    const result = await pool.query(
      `INSERT INTO appointments (patient_id, doctor_id, appointment_date, reason)
       VALUES ($1, $2, $3, $4)
       RETURNING id, patient_id AS "patientId", doctor_id AS "doctorId",
       appointment_date AS "appointmentDate", reason, status`,
      [data.patientId, data.doctorId, data.appointmentDate, data.reason]
    );
    return result.rows[0];
  }

  async findAll(): Promise<AppointmentRecord[]> {
    const result = await pool.query(
      `SELECT id, patient_id AS "patientId", doctor_id AS "doctorId",
       appointment_date AS "appointmentDate", reason, status
       FROM appointments ORDER BY appointment_date`
    );
    return result.rows;
  }

  async findById(id: number): Promise<AppointmentRecord | null> {
    const result = await pool.query(
      `SELECT id, patient_id AS "patientId", doctor_id AS "doctorId",
       appointment_date AS "appointmentDate", reason, status
       FROM appointments WHERE id = $1`,
      [id]
    );
    return result.rows[0] ?? null;
  }

  async update(id: number, data: Partial<AppointmentInput>): Promise<AppointmentRecord | null> {
    const current = await this.findById(id);
    if (!current) return null;
    const updated = {
      patientId: data.patientId ?? current.patientId,
      doctorId: data.doctorId ?? current.doctorId,
      appointmentDate: data.appointmentDate ?? current.appointmentDate,
      reason: data.reason ?? current.reason
    };
    const result = await pool.query(
      `UPDATE appointments SET patient_id=$1, doctor_id=$2, appointment_date=$3, reason=$4
       WHERE id=$5
       RETURNING id, patient_id AS "patientId", doctor_id AS "doctorId",
       appointment_date AS "appointmentDate", reason, status`,
      [updated.patientId, updated.doctorId, updated.appointmentDate, updated.reason, id]
    );
    return result.rows[0] ?? null;
  }

  async cancel(id: number): Promise<AppointmentRecord | null> {
    const result = await pool.query(
      `UPDATE appointments SET status='CANCELADA' WHERE id=$1 AND status='AGENDADA'
       RETURNING id, patient_id AS "patientId", doctor_id AS "doctorId",
       appointment_date AS "appointmentDate", reason, status`,
      [id]
    );
    return result.rows[0] ?? null;
  }

  async doctorExists(id: number): Promise<boolean> {
    const result = await pool.query('SELECT 1 FROM doctors WHERE id=$1', [id]);
    return (result.rowCount ?? 0) > 0;
  }

  async patientExists(id: number): Promise<boolean> {
    const result = await pool.query('SELECT 1 FROM patients WHERE id=$1', [id]);
    return (result.rowCount ?? 0) > 0;
  }

  async hasScheduleConflict(doctorId: number, appointmentDate: string, ignoreId?: number): Promise<boolean> {
    const result = await pool.query(
      `SELECT 1 FROM appointments
       WHERE doctor_id=$1 AND appointment_date=$2 AND status='AGENDADA'
       AND ($3::integer IS NULL OR id <> $3)`,
      [doctorId, appointmentDate, ignoreId ?? null]
    );
    return (result.rowCount ?? 0) > 0;
  }
}
