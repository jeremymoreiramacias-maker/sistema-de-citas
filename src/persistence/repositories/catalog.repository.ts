import { pool } from '../../database/pool.js';

export class CatalogRepository {
  async createPatient(data: { fullName: string; identification: string; phone: string; email: string }) {
    const result = await pool.query(
      `INSERT INTO patients (full_name, identification, phone, email)
       VALUES ($1,$2,$3,$4)
       RETURNING id, full_name AS "fullName", identification, phone, email`,
      [data.fullName, data.identification, data.phone, data.email]
    );
    return result.rows[0];
  }

  async listDoctors() {
    const result = await pool.query(
      `SELECT id, full_name AS "fullName", specialty, email
       FROM doctors WHERE active=true ORDER BY full_name`
    );
    return result.rows;
  }

  async listAvailableAppointments(doctorId: number, date: string) {
    const result = await pool.query(
      `SELECT to_char(slot, 'HH24:MI') AS time
       FROM generate_series($2::date + time '08:00',
                            $2::date + time '16:30',
                            interval '30 minutes') AS slot
       WHERE NOT EXISTS (
         SELECT 1 FROM appointments a
         WHERE a.doctor_id=$1 AND a.appointment_date=slot AND a.status='AGENDADA'
       )
       ORDER BY slot`,
      [doctorId, date]
    );
    return result.rows.map((row: { time: string }) => row.time);
  }
}
