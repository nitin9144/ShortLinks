
import { shortlink } from "@/model/schema";
import { redirect } from "next/navigation";
import mongoose from "mongoose";


export default async function Page({ params }) {
 const { short } = await params
  const cleanShort = short.trim().replace(/^\/+/, '').replace(process.env.NEXT_PUBLIC_HOST || '', "");

  // Fallback for missing env
  const MONGODB_URL = process.env.MONGODB_URL || "mongodb://localhost:27017/urlshortener";
  const HOST = process.env.NEXT_PUBLIC_HOST || "/";

  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(MONGODB_URL);
  }

  const doc = await shortlink.findOne({ shorturl: cleanShort });
  if (doc && doc.url) {
    let targetUrl = doc.url;
    if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
      targetUrl = "https://" + targetUrl;
    }
    redirect(targetUrl);
  } else {
    // Optionally, render a 404 or redirect to home
    redirect(HOST);
  }
  }
