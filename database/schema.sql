CREATE TABLE IF NOT EXISTS patients (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  identification VARCHAR(30) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(150) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS doctors (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  specialty VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS appointments (
  id SERIAL PRIMARY KEY,
  patient_id INTEGER NOT NULL REFERENCES patients(id),
  doctor_id INTEGER NOT NULL REFERENCES doctors(id),
  appointment_date TIMESTAMP NOT NULL,
  reason VARCHAR(500) NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'AGENDADA'
    CHECK (status IN ('AGENDADA', 'CANCELADA')),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE UNIQUE INDEX IF NOT EXISTS unique_active_doctor_slot
ON appointments (doctor_id, appointment_date)
WHERE status = 'AGENDADA';

INSERT INTO doctors (full_name, specialty, email)
VALUES
 ('Dra. María López', 'Medicina general', 'maria.lopez@clinica.test'),
 ('Dr. Carlos Pérez', 'Pediatría', 'carlos.perez@clinica.test'),
 ('Dra. Ana Vera', 'Cardiología', 'ana.vera@clinica.test')
ON CONFLICT (email) DO NOTHING;
