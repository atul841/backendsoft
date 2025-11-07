import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    package: { type: String, required: true },
    course: { type: String, required: true },
    question: { type: String, required: true },
    ip: { type: String },
    date: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Question", questionSchema);
