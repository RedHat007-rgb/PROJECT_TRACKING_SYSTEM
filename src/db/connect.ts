import mongoose from "mongoose";

export const connectDB = async (uri: string) => {
  try {
    await mongoose.connect(uri);
    console.log("DB Connection successfulll.......");
  } catch (error) {
    console.log(error);
    throw new Error("Mongoose connection failed");
  }
};
