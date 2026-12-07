Sistema de Agendamiento de Citas Médicas

API REST desarrollada con Node.js, TypeScript, Express y PostgreSQL. Implementa una arquitectura monolítica organizada en tres capas: presentación, aplicación y persistencia.

1. Requisitos

Node.js 20 o superior.

npm.

PostgreSQL 14 o superior.

2. Instalación y configuración

Instalar las dependencias del proyecto:

npm.cmd install

Crear el archivo .env en la carpeta principal del proyecto y configurar la conexión:

PORT=3000
DATABASE_URL=postgresql://postgres:TU_CLAVE@localhost:5432/citas_medicas

Reemplazar TU_CLAVE por la contraseña configurada en PostgreSQL.

Crear la base de datos citas_medicas desde PostgreSQL:

CREATE DATABASE citas_medicas;

Inicializar las tablas y los médicos de ejemplo:

npm.cmd run db:init

3. Ejecución

Iniciar el servidor en modo desarrollo:

npm.cmd run dev

La API estará disponible en:

http://localhost:3000

Comprobar el funcionamiento del servicio:

GET http://localhost:3000/health

Compilar el proyecto:

npm.cmd run build

Ejecutar la versión compilada:

npm.cmd start

4. Pruebas automatizadas

Ejecutar las pruebas con Vitest:

npm.cmd test

Las pruebas de los casos de uso utilizan repositorios simulados para comprobar las reglas de negocio sin depender de una conexión real con PostgreSQL.

5. Arquitectura del sistema

El proyecto utiliza una arquitectura monolítica de tres capas:

Presentación (src/presentation): contiene las rutas y controladores HTTP. Recibe las solicitudes y devuelve las respuestas.

Aplicación (src/application): contiene los casos de uso, las validaciones y las reglas de negocio.

Persistencia (src/persistence): contiene los repositorios y las consultas SQL para acceder a PostgreSQL.

La carpeta src/database contiene la configuración de conexión y database/schema.sql define la estructura de la base de datos.

Flujo de una solicitud:

Cliente HTTP → Presentación → Aplicación → Persistencia → PostgreSQL.

6. Endpoints principales

Método

Ruta

Función

POST

/api/patients

Registrar paciente

GET

/api/doctors

Listar médicos

GET

/api/doctors/:doctorId/available-times?date=AAAA-MM-DD

Consultar horarios disponibles

POST

/api/appointments

Agendar cita

GET

/api/appointments

Listar citas

GET

/api/appointments/:id

Consultar cita por identificador

PUT

/api/appointments/:id

Modificar cita

PATCH

/api/appointments/:id/cancel

Cancelar cita

El contrato de la API se encuentra documentado en docs/openapi.yaml.

7. Ejemplos de solicitudes

Registrar un paciente (POST /api/patients):

{
  "fullName": "Juan Pérez",
  "identification": "1312345679",
  "phone": "0991234567",
  "email": "juan@example.com"
}

Agendar una cita (POST /api/appointments):

{
  "patientId": 1,
  "doctorId": 1,
  "appointmentDate": "2030-05-20T09:00:00",
  "reason": "Consulta general"
}

Los identificadores deben corresponder a registros existentes y la fecha de la cita debe ser futura.

8. Reglas principales del sistema

El paciente y el médico deben existir para registrar una cita.

No se permite agendar citas en fechas pasadas.

Un médico no puede tener dos citas activas en el mismo horario.

Una cita cancelada no puede cancelarse nuevamente.

Las consultas SQL utilizan parámetros para proteger la información y evitar inyecciones SQL.

9. Documentación y control de versiones

docs/openapi.yaml: contrato de la API.

docs/bitacora.md: registro de actividades, cambios y pruebas realizadas.

tests/: pruebas automatizadas con Vitest.
