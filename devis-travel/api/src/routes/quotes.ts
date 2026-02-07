import { Router } from 'express';
import { QuoteSchema } from '../schemas/quote.schema.js';
import { pool } from '../db/index.js';
import { quoteQueue } from '../queue/queue.js';

export const router = Router();

router.post('/quotes', async (req, res) => {
  const parse = QuoteSchema.safeParse(req.body);
  if(!parse.success){
    return res.status(400).json({ message: 'Payload invalide', issues: parse.error.issues });
  }
  const { origin, destination, departureDate, arrivalDate, classes } = parse.data;
  if(new Date(arrivalDate) < new Date(departureDate)){
    return res.status(400).json({ message: "La date d’arrivée doit être ≥ la date de départ" });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const ins = await client.query(
      `INSERT INTO quotes(origin, destination, departure_date, arrival_date, classes, status)
       VALUES ($1,$2,$3,$4,$5,'queued') RETURNING id`,
      [origin, destination, departureDate, arrivalDate, classes]
    );
    const id = ins.rows[0].id;

    await quoteQueue.add('process-quote', { id }, {
      removeOnComplete: 1000,
      removeOnFail: 1000,
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 }
    });

    await client.query(`INSERT INTO quote_events(quote_id, status, message) VALUES ($1,$2,$3)`, [id, 'queued', 'Quote queued']);
    await client.query('COMMIT');

    res.json({ id });
  } catch(e){
    await client.query('ROLLBACK');
    res.status(500).json({ message: 'Erreur serveur' });
  } finally {
    client.release();
  }
});

router.get('/quotes/:id', async (req, res) => {
  const { id } = req.params;
  const r = await pool.query(`SELECT * FROM quotes WHERE id=$1`, [id]);
  if(!r.rows[0]) return res.status(404).json({ message: 'Not found' });
  res.json(r.rows[0]);
});
