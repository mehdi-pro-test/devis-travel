import dotenv from 'dotenv';
dotenv.config();

export const env = {
  pg: {
    host: process.env.PGHOST || 'localhost',
    port: parseInt(process.env.PGPORT || '5432', 10),
    user: process.env.PGUSER || 'postgres',
    password: process.env.PGPASSWORD || 'postgres',
    database: process.env.PGDATABASE || 'quotes',
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
  },
  concurrency: parseInt(process.env.WORKER_CONCURRENCY || '5', 10),
  rate: { max: parseInt(process.env.WORKER_RATE_MAX || '100', 10), duration: parseInt(process.env.WORKER_RATE_DURATION || '60000', 10) },
};
