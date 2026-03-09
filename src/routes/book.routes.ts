import { Router } from "express";
import { BookController } from "../controllers/book.controller.js";

const router = Router();

router.get("/average-price", BookController.getAveragePriceByGenre);
router.get("/with-authors", BookController.getBooksWithAuthors);

router.get("/", BookController.getAllBooks);
router.get("/with-authors", BookController.getBooksWithAuthors);
router.get("/ranking", BookController.getRanking);

router.post("/", BookController.createBook);
router.get("/author-count", BookController.getAuthorBookCount);

router.get("/", BookController.getAllBooks);
router.get("/:id", BookController.getBookById);

router.delete("/:id", BookController.deleteBook);
router.patch("/:id", BookController.updateBook);
export default router;
