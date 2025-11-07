import mongoose from "mongoose";

const rejectedWithdrawalSchema = new mongoose.Schema({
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
  rejectDate: { type: Date, default: Date.now },
  rejectedBy: String,
  remarks: String,
});

export default mongoose.model("RejectedWithdrawal", rejectedWithdrawalSchema);
