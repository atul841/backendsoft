import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema({
  imageUrl: { type: String },
  ip: { type: String },
  date: { type: String },
}, { timestamps: true });

export default mongoose.model("Banner", bannerSchema);
