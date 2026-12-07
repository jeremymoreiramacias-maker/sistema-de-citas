import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { pool } from '../src/database/pool.js';

try {
  const sql = await readFile(new URL('../database/schema.sql', import.meta.url), 'utf8');
  await pool.query(sql);
  console.log('Base de datos inicializada correctamente.');
} catch (error) {
  console.error('No se pudo inicializar la base de datos:', error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
