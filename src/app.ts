import express, { type Application } from "express";
import authorRoutes from "./routes/author.routes.js";
import bookRoutes from "./routes/book.routes.js";

const app: Application = express();

app.use(express.json());

app.use("/authors", authorRoutes);

app.use("/books", bookRoutes);

app.get("/", (req, res) => {
  res.send("Selamat datang di Library API /authors ");
});
export default app;
