import mongoose from "mongoose";
const shortlinkschema = new mongoose.Schema({
  url: String,
  shorturl: String,
});
export const shortlink =
  mongoose.models["shortlink"] || mongoose.model("shortlink", shortlinkschema);
