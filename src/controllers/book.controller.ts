import { type Request, type Response } from "express";
import { BookService } from "../services/book.service.js";

export const BookController = {
  async getAllBooks(req: Request, res: Response) {
    try {
      const { search, genre } = req.query;
      const books = await BookService.getAllBooks(
        search as string,
        genre as string,
      );
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: "Error fetching books" });
    }
  },

  async createBook(req: Request, res: Response) {
    try {
      const newBook = await BookService.createBook(req.body);
      res.status(201).json(newBook);
    } catch (error: any) {
      if (error.code === "23503") {
        return res.status(400).json({ message: "Author ID not found" });
      }
      res.status(500).json({ message: "Error creating book" });
    }
  },

  async getBooksWithAuthors(req: Request, res: Response) {
    try {
      const data = await BookService.getBooksWithAuthors();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Error fetching books with authors" });
    }
  },

  async getAuthorBookCount(req: Request, res: Response) {
    try {
      const data = await BookService.getAuthorBookCount();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Error fetching book count" });
    }
  },

  async getRanking(req: Request, res: Response) {
    try {
      const data = await BookService.getBookRanking();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Error fetching ranking" });
    }
  },

  async getAveragePriceByGenre(req: Request, res: Response) {
    try {
      const data = await BookService.getAveragePriceByGenre();
      res.status(200).json(data);
    } catch (error: any) {
      console.error("❌ ERROR AVG PRICE:", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
  async getBookById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const book = await BookService.getBookById(Number(id));

      if (!book) {
        return res.status(404).json({ message: "Book not found" });
      }

      res.status(200).json(book);
    } catch (error: any) {
      console.error("❌ ERROR GET BOOK BY ID:", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  async updateBook(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updatedBook = await BookService.updateBook(Number(id), req.body);

      if (!updatedBook) {
        return res.status(404).json({ message: "Book not found" });
      }

      res.status(200).json({ message: "Update success", data: updatedBook });
    } catch (error: any) {
      console.error("❌ ERROR UPDATE BOOK:", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },

  async deleteBook(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deletedCount = await BookService.deleteBook(Number(id));

      if (deletedCount === 0) {
        return res.status(404).json({ message: "Book not found" });
      }

      res.status(200).json({ message: "Book deleted successfully" });
    } catch (error: any) {
      console.error("❌ ERROR DELETE BOOK:", error.message);
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
};
