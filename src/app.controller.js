import express from "express";
import { dbConnection } from "./database/db.connection.js";
import bookRouter from "./module/book.route.js";

export const bootstrap = async () => {
  const app = express();
  const port = 3002;
  app.use(express.json());
  await dbConnection();
  app.use("/collection", bookRouter);
  app.listen(port, () => {
    console.log(`server is running in port ${port}`);
  });
};
