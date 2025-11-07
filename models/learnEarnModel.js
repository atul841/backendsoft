import mongoose from "mongoose";

const learnEarnSchema = new mongoose.Schema({
  memberId: String,
  name: String,
  business: Number,
  income: Number,
  payable: Number,
  referenceId: String,
  incomeType: String,
  incomeDate: { type: Date, default: Date.now },
});

export default mongoose.model("LearnEarnIncome", learnEarnSchema);
