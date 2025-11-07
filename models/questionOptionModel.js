import mongoose from "mongoose";

const questionOptionSchema = new mongoose.Schema({
  package: String,
  course: String,
  question: String,
  optionA: String,
  optionB: String,
  optionC: String,
  optionD: String,
  correct: String,
  ip: String,
  date: String,
});

export default mongoose.model("QuestionOption", questionOptionSchema);
