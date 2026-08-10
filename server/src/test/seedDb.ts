import { pool } from "../db";

async function seedDatabase() {
  await pool.query(`
    INSERT INTO books (title, author, year, is_read)
    VALUES
      ('Clean Code', 'Robert C. Martin', 2008, false),
      ('The Pragmatic Programmer', 'David Thomas', 1999, false),
      ('You Don''t Know JS', 'Kyle Simpson', 2015, true);
  `);

  console.log("Test database seeded successfully");

  await pool.end();
}

seedDatabase().catch((error) => {
  console.error("Failed to seed test database:", error);
  process.exit(1);
});
