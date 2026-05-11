const express = require('express');
const { Pool } = require('pg');
const app = express();
const PORT = process.env.PORT || 3000;

const pool = new Pool({
  host: process.env.DB_HOST || 'postgres',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'novatech',
  user: process.env.DB_USER || 'novatech',
  password: process.env.DB_PASSWORD || 'dev-password',
});

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', database: 'connected' });
  } catch (e) {
    res.status(503).json({ status: 'unhealthy', database: e.message });
  }
});

app.get('/', (req, res) => {
  res.json({
    service: 'NovaTech IoT API',
    version: process.env.API_VERSION || '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/api/sensors', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM sensordaten ORDER BY erstellt_am DESC LIMIT 50'
    );
    res.json({ sensors: result.rows, count: result.rows.length });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(PORT, () => console.log('NovaTech API on :' + PORT));
