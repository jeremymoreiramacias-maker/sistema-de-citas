import express from 'express';
import cors from 'cors';
import router from './presentation/routes/index.js';
import { AppError } from './application/errors.js';

export const app = express();
app.use(cors());
app.use(express.json());
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'Sistema de Citas Médicas' }));
app.use('/api', router);
app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada.' }));
app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof AppError) return res.status(error.statusCode).json({ error: error.message });
  console.error(error);
  return res.status(500).json({ error: 'Error interno del servidor.' });
});
