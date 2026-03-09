import express, { type Request, type Response } from "express";
import { pool } from "../config/db.js";

const app = express();
app.use(express.json());
app.get("/authors", async (req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM authors");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
