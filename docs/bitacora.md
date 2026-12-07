BITÁCORA DE INCREMENTOS Y CAMBIOS

Proyecto: Sistema de Agendamiento de Citas Médicas

Registro de las actividades realizadas y los resultados comprobados durante el desarrollo del sistema.

1. REGISTRO DE ACTIVIDADES

Actividad 1: Estructura del monolito en capas

Fecha: 04/12/2026

Prueba: Revisión de la estructura del proyecto.

Resultado: Se creó la estructura organizada en las capas de presentación, aplicación y persistencia.

Actividad 2: Inicialización de PostgreSQL

Fecha: 04/12/2026

Prueba: npm.cmd run db:init

Resultado: Base de datos inicializada correctamente.

Actividad 3: Registro de pacientes

Fecha: 04/12/2026

Prueba: Postman - POST /api/patients.

Resultado: Paciente registrado correctamente.

Actividad 4: Consulta de médicos

Fecha: 04/12/2026

Prueba: Postman - GET /api/doctors.

Resultado: Lista de médicos obtenida correctamente.

Actividad 5: Consulta de horarios disponibles

Fecha: 04/12/2026

Prueba: Postman - GET /api/doctors/1/available-times.

Resultado: Horarios disponibles consultados correctamente.

Actividad 6: Agendamiento de citas

Fecha: 04/12/2026

Prueba: Postman - POST /api/appointments.

Resultado: Cita creada correctamente.

Actividad 7: Consulta de citas

Fecha: 04/12/2026

Prueba: Postman - GET /api/appointments.

Resultado: Citas consultadas correctamente.

Actividad 8: Consulta de cita por identificador

Fecha: 04/12/2026

Prueba: Postman - GET /api/appointments/2.

Resultado: Cita encontrada correctamente.

Actividad 9: Modificación de citas

Fecha: 04/12/2026

Prueba: Postman - PUT /api/appointments/2.

Resultado: Cita modificada correctamente.

Actividad 10: Cancelación de citas

Fecha: 04/12/2026

Prueba: Postman - PATCH /api/appointments/2/cancel.

Resultado: Cita cancelada correctamente.

Actividad 11: Validación de cancelación duplicada

Fecha: 04/12/2026

Prueba: Segunda solicitud PATCH para cancelar la misma cita.

Resultado: Se obtuvo el código HTTP 409, indicando que la cita ya estaba cancelada.

Actividad 12: Pruebas automatizadas

Fecha: 06/12/2026

Prueba: npm.cmd test

Resultado: 5 pruebas automatizadas aprobadas de 5 ejecutadas mediante Vitest.

Actividad 13: Verificación de compilación

Fecha: 06/12/2026

Prueba: npm.cmd run build

Resultado: Compilación de TypeScript completada correctamente, sin errores.

2. ARCHIVOS Y COMPONENTES TRABAJADOS

src/presentation/: rutas y controladores encargados de recibir las solicitudes HTTP y devolver respuestas.

src/application/: casos de uso, validaciones y reglas de negocio.

src/persistence/: repositorios encargados de las operaciones con PostgreSQL.

src/database/: configuración de conexión con la base de datos.

database/: estructura y creación de las tablas.

scripts/: scripts para inicializar la base de datos.

tests/: pruebas automatizadas mediante Vitest.

docs/openapi.yaml: documentación del contrato de la API.

README.md: instrucciones de instalación y ejecución.

docs/bitacora.md: registro de actividades y verificaciones.

3. RELACIÓN CON LOS DRIVERS PRIORIZADOS

Disponibilidad: consultar los horarios libres de un médico para una fecha determinada.

Integridad: impedir el registro de citas con pacientes o médicos inexistentes.

Consistencia: evitar que un médico tenga dos citas activas en el mismo horario.

Mantenibilidad: organizar el sistema mediante las capas de presentación, aplicación y persistencia.

Verificabilidad: comprobar el funcionamiento de los casos de uso mediante pruebas automatizadas con Vitest y pruebas manuales con Postman.

4. RESUMEN DE VERIFICACIÓN

Base de datos PostgreSQL inicializada correctamente.

Servidor ejecutándose en el puerto 3000.

Operaciones principales de la API comprobadas mediante Postman.

Cinco pruebas automatizadas aprobadas mediante Vitest.

Compilación de TypeScript completada sin errores.

Contrato OpenAPI creado y en revisión.

Repositorio de GitHub pendiente de publicación.

5. PENDIENTES

Revisar y completar el contrato OpenAPI.

Finalizar las instrucciones de instalación y ejecución en el README.

Ampliar las pruebas automatizadas para cubrir otros flujos principales, si el tiempo lo permite.

Publicar el proyecto en GitHub.

Registrar la rama y el commit final para la entrega.