import mongoose from "mongoose";

const pendingWithdrawalSchema = new mongoose.Schema({
  memberId: String,
  orderNumber: String,
  walletBalance: Number,
  requestAmount: Number,
  adminCharge: Number,
  tds: Number,
  payable: Number,
  accountHolderName: String,
  accountNo: String,
  ifscCode: String,
  bankName: String,
  entryDate: { type: Date, default: Date.now },
});

export default mongoose.model("PendingWithdrawal", pendingWithdrawalSchema);
