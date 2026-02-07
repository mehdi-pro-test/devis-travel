import { pool } from './db.js';

export async function updateStatus(id: string, status: string, message?: string, payload?: any){
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(`UPDATE quotes SET status=$1, result_payload=$2, updated_at=NOW() WHERE id=$3`, [status, payload ?? null, id]);
    await client.query(`INSERT INTO quote_events(quote_id,status,message) VALUES ($1,$2,$3)`, [id, status, message ?? null]);
    await client.query('COMMIT');
  } catch(e){
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}
