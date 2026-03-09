import { pool } from "../config/db.js";

export const AuthorService = {
  async getAllAuthors() {
    const result = await pool.query("SELECT * FROM authors ORDER BY id ASC");
    return result.rows;
  },

  async createAuthor(name: string, email: string, birth_date: string) {
    const query =
      "INSERT INTO authors (name, email, birth_date) VALUES ($1, $2, $3) RETURNING *";
    const values = [name, email, birth_date];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getAuthorById(id: number) {
    const query = "SELECT * FROM authors WHERE id = $1";
    const result = await pool.query(query, [id]);
    return result.rows[0];
  },
};
