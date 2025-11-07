import mongoose from "mongoose";

const adminWithdrawTransactionSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String },
  type: { type: String, enum: ["Credit", "Debit"], required: true },
  amount: { type: Number, required: true },
  remark: { type: String },
  walletType: { type: String, default: "Manual" },
  transactionNo: { type: String, required: true },
  entryDate: { type: Date, default: Date.now },
});

export default mongoose.model(
  "AdminWithdrawTransaction",
  adminWithdrawTransactionSchema
);
