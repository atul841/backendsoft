import mongoose from "mongoose";

const withdrawWalletDebitCreditSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String },
  walletBalance: { type: Number, default: 0 },
  type: { type: String, enum: ["debit", "credit"], required: true },
  amount: { type: Number, required: true },
  remarks: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("WithdrawWalletDebitCredit", withdrawWalletDebitCreditSchema);
