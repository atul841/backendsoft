// models/PendingFund.js
import mongoose from "mongoose";

const PendingFundSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String },
  orderNumber: { type: String, required: true },
  amount: { type: Number, required: true },
  transactionHash: { type: String },
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" },
  entryDate: { type: Date, default: Date.now },
});

export default mongoose.model("PendingFund", PendingFundSchema);
