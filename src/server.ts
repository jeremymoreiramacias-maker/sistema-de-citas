import 'dotenv/config';
import { app } from './app.js';
import { pool } from './database/pool.js';

const port = Number(process.env.PORT ?? 3000);
const server = app.listen(port, () => console.log(`Servidor activo en http://localhost:${port}`));

const shutdown = async () => {
  server.close();
  await pool.end();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
