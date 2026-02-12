import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./db/connect";
import mongoose from "mongoose";
dotenv.config();
const app = express();

const port = Number(process.env.PORT) || 3000;
const uri = process.env.MONGOOSE_URI;

function mongooseUri(): string {
  const uri = process.env.MONGOOSE_URI;
  if (!uri) {
    throw new Error("please check the DB_URL.......");
  }
  return uri;
}
async function connect() {
  try {
    await connectDB(mongooseUri());
    app.listen(port, () => {
      console.log(`server is listening to port: ${port}......... `);
    });
  } catch (error) {
    console.error("Mongoose connection failed...........");
    process.exit(1);
  }
}

connect();
