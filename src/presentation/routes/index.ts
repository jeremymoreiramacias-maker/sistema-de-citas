import { Router } from 'express';
import { AppointmentController } from '../controllers/appointment.controller.js';
import { CatalogController } from '../controllers/catalog.controller.js';
import { AppointmentUseCases } from '../../application/use-cases/appointment.use-cases.js';
import { CatalogUseCases } from '../../application/use-cases/catalog.use-cases.js';
import { AppointmentRepository } from '../../persistence/repositories/appointment.repository.js';
import { CatalogRepository } from '../../persistence/repositories/catalog.repository.js';

const router = Router();
const appointmentController = new AppointmentController(new AppointmentUseCases(new AppointmentRepository()));
const catalogController = new CatalogController(new CatalogUseCases(new CatalogRepository()));

router.post('/patients', catalogController.createPatient);
router.get('/doctors', catalogController.listDoctors);
router.get('/doctors/:doctorId/available-times', catalogController.available);
router.post('/appointments', appointmentController.create);
router.get('/appointments', appointmentController.list);
router.get('/appointments/:id', appointmentController.get);
router.put('/appointments/:id', appointmentController.update);
router.patch('/appointments/:id/cancel', appointmentController.cancel);

export default router;
