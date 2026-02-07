import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: parseInt(process.env.API_PORT || '3000', 10),
  runMigrations: (process.env.RUN_MIGRATIONS || 'true') === 'true',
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
  }
};
