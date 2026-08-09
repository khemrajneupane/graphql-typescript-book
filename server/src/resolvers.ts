import { pool } from "./db";

export const resolvers = {
  Query: {
    books: async () => {
      const result = await pool.query("SELECT * FROM books");

      return result.rows;
    },
  },

  Mutation: {
    addBook: async (
      _: unknown,
      args: {
        title: string;
        author: string;
        year: number;
      },
    ) => {
      const { title, author, year } = args;

      const result = await pool.query(
        `
        INSERT INTO books (title, author, year)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [title, author, year],
      );

      return result.rows[0];
    },

    updateBook: async (
      _: unknown,
      args: {
        id: string;
        title?: string;
        author?: string;
        year?: number;
        is_read?: boolean;
      },
    ) => {
      const { id, title, author, year, is_read } = args;

      const fields: string[] = [];
      const values: (string | number | boolean)[] = [];

      if (title !== undefined) {
        fields.push(`title = $${values.length + 1}`);
        values.push(title);
      }

      if (author !== undefined) {
        fields.push(`author = $${values.length + 1}`);
        values.push(author);
      }

      if (year !== undefined) {
        fields.push(`year = $${values.length + 1}`);
        values.push(year);
      }

      if (is_read !== undefined) {
        fields.push(`is_read = $${values.length + 1}`);
        values.push(is_read);
      }

      if (fields.length === 0) {
        throw new Error("No fields provided for update");
      }

      values.push(id);
      const result = await pool.query(
        `
        UPDATE books
        SET ${fields.join(", ")}
        WHERE id = $${values.length}
        RETURNING *
        `,
        values,
      );

      if (result.rows.length === 0) {
        throw new Error("Book not found");
      }

      return result.rows[0];
    },

    deleteBook: async (
      _: unknown,
      args: {
        id: string;
      },
    ) => {
      const result = await pool.query(
        `
        DELETE FROM books
        WHERE id = $1
        RETURNING *
        `,
        [args.id],
      );

      return result.rows.length > 0;
    },
  },
};
