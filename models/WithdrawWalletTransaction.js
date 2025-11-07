import mongoose from "mongoose";

const withdrawWalletTransactionSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String },
  type: { type: String, enum: ["Debit", "Credit"], required: true },
  amount: { type: Number, required: true },
  remarks: { type: String },
  walletBalance: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("WithdrawWalletTransaction", withdrawWalletTransactionSchema);
