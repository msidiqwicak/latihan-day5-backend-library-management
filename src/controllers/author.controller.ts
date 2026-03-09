import { type Request, type Response } from "express";
import { AuthorService } from "../services/author.service.js";

export const AuthorController = {

  async getAllAuthors(req: Request, res: Response) {
  try {
    const authors = await AuthorService.getAllAuthors();
    res.status(200).json(authors);
  } catch (error: any) {

    console.error("❌ ERROR CONTROLLER:", error.message); 
    
    res.status(500).json({ message: 'Internal Server Error' });
  }
},
  async createAuthor(req: Request, res: Response) {
    try {
      const { name, email, birth_date } = req.body;
      const newAuthor = await AuthorService.createAuthor(
        name,
        email,
        birth_date,
      );
      res.status(201).json(newAuthor);
    } catch (error: any) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  },
  async getAuthorById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const author = await AuthorService.getAuthorById(Number(id));
      if (!author) {
        return res.status(404).json({ message: "Author not Found" });
      }
      res.status(200).json(author);
    } catch (error) {
      res.status(500).json({ message: "internal server Error" });
    }
  },
};
