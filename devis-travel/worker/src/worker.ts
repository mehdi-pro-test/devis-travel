import { Worker, Job } from 'bullmq';
import Redis from 'ioredis';
import { env } from './env.js';
import { logger } from './logger.js';
import { pool } from './db.js';
import { updateStatus } from './status.js';
import { Quote } from './types.js';
import { selectHandler } from './rules/router.js';
import { handlers } from './handlers/index.js';

const connection = new Redis({ host: env.redis.host, port: env.redis.port });

const worker = new Worker('quotes', async (job: Job) => {
  const { id } = job.data as { id: string };
  const r = await pool.query(`SELECT * FROM quotes WHERE id=$1`, [id]);
  const quote = r.rows[0] as Quote | undefined;
  if(!quote) throw new Error(`Quote not found: ${id}`);

  await updateStatus(id, 'processing', 'Job démarré');

  const handlerName = selectHandler(quote);
  const handler = handlers[handlerName] || handlers['pointme'];
  const result = await handler(quote);

  await updateStatus(id, 'done', 'Job terminé', result);
}, { connection, concurrency: env.concurrency, limiter: { max: env.rate.max, duration: env.rate.duration } });

worker.on('completed', (job) => logger.info({ jobId: job.id }, 'Job completed'));
worker.on('failed', (job, err) => logger.error({ jobId: job?.id, err }, 'Job failed'));
