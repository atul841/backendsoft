import mongoose from "mongoose";

const referralIncomeSchema = new mongoose.Schema({
  memberId: String,
  memberName: String,
  teamId: String,
  teamName: String,
  level: Number,
  business: Number,
  income: Number,
  payable: Number,
  referenceId: String,
  incomeType: String,
  incomeDate: { type: Date, default: Date.now },
});

export default mongoose.model("ReferralIncome", referralIncomeSchema);
