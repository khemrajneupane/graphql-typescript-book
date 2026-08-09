import { pool } from "./db";

export const resolvers = {
  Query: {
    books: async () => {
      const result = await pool.query("SELECT * FROM books");
      console.log(result.rows);
      return result.rows;
    },
  },
};
