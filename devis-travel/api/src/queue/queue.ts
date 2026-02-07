import { Queue } from 'bullmq';
import Redis from 'ioredis';
import { env } from '../env.js';

const connection = new Redis({ host: env.redis.host, port: env.redis.port });
export const quoteQueue = new Queue('quotes', { connection });
