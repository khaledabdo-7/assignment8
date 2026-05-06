// db.createCollection("books", {validator :{$and : [{title : {$type : "string" }}, {title : {$regex : /.+/}}]} })
import { ObjectId } from "mongodb";
import { getDb } from "../database/db.connection.js";

export const createBookCollection = async (req, res) => {
  try {
    const db = getDb();
    const book = await db.createCollection("books", {
      validator: {
        $and: [{ title: { $type: "string" } }, { title: { $regex: /.+/ } }],
      },
    });

    res.status(201).json({ ok: 1 });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const insertAuthors = async (req, res) => {
  try {
    const db = getDb();

    const author = await db.collection("authors").insertOne(req.body);
    res.status(201).json({
      acknowledged: author.acknowledged,
      insertedId: author.insertedId,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const cappedLogs = async (req, res) => {
  const db = getDb();
  try {
    const logs = await db.createCollection("logs", {
      capped: true,
      size: 1048576,
    });
    res.status(201).json({ ok: 1 });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const createIndex = async (req, res) => {
  const db = getDb();
  try {
    const index = await db.collection("books").createIndex({ title: 1 });
    res.status(201).json({ index });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const insertBook = async (req, res) => {
  try {
    const db = getDb();

    const book = await db.collection("books").insertOne(req.body);
    res.status(201).json({
      acknowledged: book.acknowledged,
      insertedId: book.insertedId,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const multiInsert = async (req, res) => {
  try {
    const db = getDb();
    const insertedList = await db.collection("books").insertMany(req.body);

    res.status(201).json({
      acknowledged: insertedList.acknowledged,
      insertedIds: insertedList.insertedIds,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const borrowBook = async (req, res) => {
  try {
    const { book_id, action } = req.body;
    const db = getDb();
    let exist = await db
      .collection("books")
      .findOne({ _id: new ObjectId(book_id) });
    if (!exist) {
      return res.status(404).json({
        message: "book borrowed or not found",
      });
    }
    const newLog = await db.collection("logs").insertOne({
      book_id,
      action,
    });
    return res.status(201).json({
      acknowledged: newLog.acknowledged,
      insertedId: newLog.insertedId,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const futureUpdate = async (req, res) => {
  try {
    const db = getDb();
    const { title, ...updatedData } = req.body;

    const updatedBook = await db.collection("books").updateOne(
      { title: title }, // Filter
      { $set: updatedData },
    );

    return res.status(200).json({
      acknowledged: updatedBook.acknowledged,
      matchedCount: updatedBook.matchedCount,
      modifiedCount: updatedBook.modifiedCount,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const findWithTitle = async (req, res) => {
  try {
    const db = getDb();
    const { title } = req.query;
    const book = await db.collection("books").findOne({ title: title });
    if (!book) {
      return res.status(404).json({
        message: "No found book",
      });
    }
    return res.status(200).json({
      book,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const findBetween = async (req, res) => {
  try {
    const db = getDb();
    const { from, to } = req.query;
    const books = await db
      .collection("books")
      .find({
        year: { $gt: Number(from), $lt: Number(to) },
      })
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json(books);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const findGenre = async (req, res) => {
  try {
    const db = getDb();
    const { genre } = req.query;
    const books = await db
      .collection("books")
      .find({ genres: genre })
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No found book",
      });
    }
    return res.status(200).json(books);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const skipLimitSort = async (req, res) => {
  try {
    const db = getDb();
    const books = await db
      .collection("books")
      .find()
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const intField = async (req, res) => {
  try {
    const db = getDb();
    const books = await db
      .collection("books")
      .find({ year: { $type: "int" } })
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const notInclude = async (req, res) => {
  try {
    const db = getDb();
    const { genres } = req.body;
    const books = await db
      .collection("books")
      .find({ genres: { $nin: genres } })
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const deleteBefore = async (req, res) => {
  try {
    const db = getDb();
    const { year } = req.query;
    const books = await db.collection("books").deleteMany({
      year: { $lt: Number(year) },
    });
    return res.status(200).json({
      acknowledged: books.acknowledged,
      deletedCount: books.deletedCount,
    });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const booksAggregate = async (req, res) => {
  try {
    const db = getDb();
    const { year } = req.body;
    const books = await db
      .collection("books")
      .aggregate([
        { $match: { year: { $gt: Number(year) } } },
        { $sort: { year: -1 } },
      ])
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json({ books });
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const booksAggregate2 = async (req, res) => {
  try {
    const db = getDb();
    const { year } = req.body;
    const books = await db
      .collection("books")
      .aggregate([
        { $match: { year: { $gt: Number(year) } } },
        { $sort: { year: -1 } },
        {
          $project: {
            _id: 0,
            title: 1,
            year: 1,
            author: 1,
          },
        },
      ])
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json(books);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const booksAggregate3 = async (req, res) => {
  try {
    const db = getDb();
    const { title } = req.body;
    const books = await db
      .collection("books")
      .aggregate([
        { $match: { title: title } },
        { $unwind: "$genres" },
        {
          $project: {
            _id: 0,
            title: 1,
            genres: 1,
          },
        },
      ])
      .toArray();
    if (books.length === 0) {
      return res.status(404).json({
        message: "No book found",
      });
    }
    return res.status(200).json(books);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};

export const bookAggregate4 = async (req, res) => {
  try {
    const db = getDb();
    const result = await db
      .collection("logs")
      .aggregate([
        {
          $lookup: {
            from: "books",
            localField: "book_id",
            foreignField: "_id",
            as: "book_details",
          },
        },
        {
          $project: {
            _id: 0,
            action: 1,
            book_details: {
              title: 1,
              author: 1,
              year: 1,
            },
          },
        },
      ])
      .toArray();

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};
