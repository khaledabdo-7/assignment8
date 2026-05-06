import { Router } from "express";
import {
  booksAggregate,
  booksAggregate2,
  booksAggregate3,
  bookAggregate4,
  borrowBook,
  cappedLogs,
  createBookCollection,
  createIndex,
  deleteBefore,
  findBetween,
  findGenre,
  findWithTitle,
  futureUpdate,
  insertAuthors,
  insertBook,
  intField,
  multiInsert,
  notInclude,
  skipLimitSort,
} from "./book.controller.js";
const bookRouter = Router();

bookRouter.post("/books", createBookCollection);
bookRouter.post("/authors", insertAuthors);
bookRouter.post("/logs/capped", cappedLogs);
bookRouter.post("/books/index", createIndex);
bookRouter.post("/add/book", insertBook);
bookRouter.post("/books/batch", multiInsert);
bookRouter.post("/logs", borrowBook);
bookRouter.patch("/books/future", futureUpdate);
bookRouter.get("/books/title", findWithTitle);
bookRouter.get("/books/year", findBetween);
bookRouter.get("/books/genre", findGenre);
bookRouter.get("/books/skip-limit", skipLimitSort);
bookRouter.get("/books/year-integer", intField);
bookRouter.get("/books/exclude-genres", notInclude);
bookRouter.delete("/books/before-year", deleteBefore);
bookRouter.get("/books/aggregate1", booksAggregate);
bookRouter.get("/books/aggregate2", booksAggregate2);
bookRouter.get("/books/aggregate3", booksAggregate3);
bookRouter.get("/books/aggregate4", bookAggregate4);

export default bookRouter;
