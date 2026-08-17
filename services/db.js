import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const db = new pg.Pool();

db.connect(async (err, client, release) => {
  if (err) {
    console.error('Connection error:', err.stack);
    return;
  }

  try {
    console.log('Connected to PostgreSQL database');

    const initQuery = `
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        title VARCHAR(100) NOT NULL
      );
    `;

    await client.query(initQuery);
    console.log('Table initialized successfully');
  } catch (err) {
    console.error('Initialization error:', err.message);
  } finally {
    release();
  }
});

export default db;