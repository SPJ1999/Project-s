const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",        // ← apna postgres user
  host: "localhost",
  database: "myappdb",     // ← upar jo DB banaya
  password: "Bangular@123",// ← apna postgres password
  port: 5432,
});

module.exports = pool;
