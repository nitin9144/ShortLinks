import mongoose from "mongoose";
import { shortlink } from "@/model/schema";
export async function POST(request) {
  try {
    await mongoose.connect(process.env.MONGODB_URL || "mongodb://localhost:27017/urlshortener");
    const entries = await shortlink.find({});
    return Response.json({ success: true, data: entries });
  
  } catch (error) {
    return Response.json({ success: false, message: "Something went wrong" });
    
  }
}
