import mongoose from "mongoose";

const rejectedFundSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String },
  orderNumber: { type: String },
  amount: { type: Number, required: true },
  utrNo: { type: String },
  status: { type: String, default: "Rejected" },
  entryDate: { type: Date, default: Date.now },
  rejectDate: { type: Date },
  rejectBy: { type: String },
  remark: { type: String },
});

export default mongoose.model("RejectedFund", rejectedFundSchema);
