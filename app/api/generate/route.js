import mongoose from "mongoose";
import { shortlink } from "@/model/schema";
export async function POST(request) {
  try {
    await mongoose.connect(process.env.MONGODB_URL || "mongodb://localhost:27017/urlshortener");
    let body = await request.json();
    body.shorturl = body.shorturl.trim().replace(/^\/+/, '');
  
    const doc = await shortlink.findOne({ shorturl: body.shorturl });
    if (doc) {
      return Response.json({ success: false, message: "URL already exists" });
    }
  
    await shortlink.create({
      url: body.url,
      shorturl: body.shorturl,
    });
    return Response.json({ success: true, message: "URL generated successfully" });
  
  } catch (error) {
    return Response.json({ success: false, message: "Something went wrong" });
    
  }
}
