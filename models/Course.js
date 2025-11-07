import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  package: { type: String, required: true },
  name: { type: String, required: true },
  month: { type: String, required: true },
  description: String,
  videoUrl: String, // path to uploaded video
});

export default mongoose.model("Course", courseSchema);
