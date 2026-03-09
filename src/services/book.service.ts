import { pool } from "../config/db.js";

export const BookService = {
  async getAllBooks(search?: string, genre?: string) {
    let query = "SELECT * FROM books WHERE 1=1";
    const values: any[] = [];

    if (search) {
      values.push(`%${search}%`);
      query += ` AND title ILIKE $${values.length}`;
    }

    if (genre) {
      values.push(genre);
      query += ` AND genre = $${values.length}`;
    }

    const result = await pool.query(query, values);
    return result.rows;
  },

  async createBook(data: {
    title: string;
    genre: string;
    price: number;
    published_date: string;
    author_id: number;
  }) {
    const query = `
      INSERT INTO books (title, genre, price, published_date, author_id)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *`;
    const values = [
      data.title,
      data.genre,
      data.price,
      data.published_date,
      data.author_id,
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async getBooksWithAuthors() {
    const query = `
      SELECT b.title, b.genre, a.name as author_name
      FROM books b
      INNER JOIN authors a ON b.author_id = a.id`;
    const result = await pool.query(query);
    return result.rows;
  },

  async getAuthorBookCount() {
    const query = `
      SELECT a.name, COUNT(b.id) as total_books
      FROM authors a
      LEFT JOIN books b ON a.id = b.author_id
      GROUP BY a.name`;
    const result = await pool.query(query);
    return result.rows;
  },

  async getBookRanking() {
    const query = `
      SELECT title, price,
      RANK() OVER (ORDER BY price DESC) as ranking
      FROM books`;
    const result = await pool.query(query);
    return result.rows;
  },

  async getAveragePriceByGenre() {
    const query = `
    SELECT genre, ROUND(AVG(price), 2) as average_price 
    FROM books 
    GROUP BY genre
  `;
    const result = await pool.query(query);
    return result.rows;
  },

  async getBookById(id: number) {
    const query = "SELECT * FROM books WHERE id = $1";
    const result = await pool.query(query, [id]);
    return result.rows[0];
  },

  async updateBook(
    id: number,
    data: { title?: string; price?: number; genre?: string },
  ) {
    const query = `
    UPDATE books 
    SET title = COALESCE($1, title), 
        price = COALESCE($2, price),
        genre = COALESCE($3, genre)
    WHERE id = $4 
    RETURNING *
  `;
    const values = [
      data.title || null,
      data.price || null,
      data.genre || null,
      id,
    ];

    const result = await pool.query(query, values);
    return result.rows[0];
  },

  async deleteBook(id: number) {
    const query = "DELETE FROM books WHERE id = $1 RETURNING *";
    const result = await pool.query(query, [id]);
    return result.rowCount;
  },
};
