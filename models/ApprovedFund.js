// models/ApprovedFund.js
import mongoose from "mongoose";

const ApprovedFundSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String },
  orderNumber: { type: String, required: true },
  amount: { type: Number, required: true },
  transactionHash: { type: String },
  status: { type: String, enum: ["Approved"], default: "Approved" },
  entryDate: { type: Date, default: Date.now },
  approveDate: { type: Date, default: Date.now },
  approveBy: { type: String },
  remark: { type: String },
});

export default mongoose.model("ApprovedFund", ApprovedFundSchema);
