import { pool } from "../db";

async function resetDatabase() {
  await pool.query(`
    TRUNCATE TABLE books RESTART IDENTITY;
  `);

  console.log("Test database reset successfully");

  await pool.end();
}

resetDatabase().catch((error) => {
  console.error("Failed to reset test database:", error);
  process.exit(1);
});
