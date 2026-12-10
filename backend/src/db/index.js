import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    // const mongoURI = process.env.MONGO_URI_ATLAS;
    console.log("mongoURI:",mongoURI)
    if (!mongoURI) {
      throw new Error("MONGODB_URI is undefined. Check .env file");
    }
    
    const connectionInstance = await mongoose.connect(
      `${mongoURI}/${DB_NAME}`
    );
// console.log("connectionInstance:",connectionInstance)
    console.log(
      `MongoDB connected! DB HOST: ${connectionInstance.connection.host}`
    );

  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;