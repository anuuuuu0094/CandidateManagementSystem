const pool = require('./config/db');

pool.query("SELECT NOW()", (err, res) => {
  if (err) {
    console.log("DB CONNECTION ERROR:", err.message);
  } else {
    console.log("DB Connected:", res.rows);
  }
  pool.end();
});
