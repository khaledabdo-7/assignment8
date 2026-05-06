import { MongoClient } from "mongodb";

const url =
  "mongodb://khaled:152003Kk@ac-fvbodjk-shard-00-00.wuq2xn8.mongodb.net:27017,ac-fvbodjk-shard-00-01.wuq2xn8.mongodb.net:27017,ac-fvbodjk-shard-00-02.wuq2xn8.mongodb.net:27017/?ssl=true&replicaSet=atlas-ayro9z-shard-0&authSource=admin&appName=Cluster0";
const client = new MongoClient(url);

const dbName = "test";

let db;

export const dbConnection = async () => {
  await client.connect();
  console.log("Connected successfully to MongoDB server");

  db = client.db(dbName);

  const collection = db.collection("books");

  return "done.";
};

export const getDb = () => {
  return db;
};
