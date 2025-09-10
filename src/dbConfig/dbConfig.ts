import mongoose from "mongoose";

let isConnected = false;

export async function connection() {
  if (isConnected) {
    console.log("⚡ Using existing MongoDB connection");
    return;
  }

  try {
    mongoose.connect(process.env.MONGO_URI || "");

    isConnected = true;
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDb connection failed:", error);
    throw error;
  }
}
