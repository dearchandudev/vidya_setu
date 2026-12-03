require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

pool.connect()
  .then(() => console.log('Connected to VidyaSetu PostgreSQL database'))
  .catch((err) => console.error('Database connection error:', err));

module.exports = pool;