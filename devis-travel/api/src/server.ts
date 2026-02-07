import express from 'express';
import { env } from './env.js';
import { logger } from './logger.js';
import { router as quotesRouter } from './routes/quotes.js';
import { pool } from './db/index.js';
import fs from 'fs';
import path from 'path';

const app = express();
app.use(express.json());
app.use('/api', quotesRouter);

async function runMigrations(){
  const sql = fs.readFileSync(path.join(process.cwd(), 'src/db/migrations/001_init.sql'), 'utf-8');
  await pool.query(sql);
}

app.get('/health', (_req, res)=> res.json({ ok: true }));

app.listen(env.port, async () => {
  if(env.runMigrations){
    try { await runMigrations(); } catch(e){ logger.error(e, 'migrations failed'); }
  }
  logger.info(`API listening on :${env.port}`);
});
