import mongoose from "mongoose";

const depositWalletSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String, required: true },
  type: { type: String, enum: ["Credit", "Debit"], required: true },
  amount: { type: String, required: true },
  remark: { type: String },
  walletType: { type: String, default: "Manual" },
  transactionNo: { type: String, required: true },
  entryDate: { type: Date, default: Date.now },
});

const DepositWallet = mongoose.model("DepositWallet", depositWalletSchema);
export default DepositWallet;
