import mongoose from "mongoose";
import { dbUrl } from "../config.js";

const connectToMongoDb = async () => {
  if (!dbUrl) {
    throw new Error("DATABASE_URL is missing");
  }

  await mongoose.connect(dbUrl);
  console.log("MongoDb is connected to database successfully");
};

export default connectToMongoDb;
