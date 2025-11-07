import mongoose from "mongoose";

const bankDetailsSchema = new mongoose.Schema(
  {
    memberId: { type: String, required: true },
    memberName: { type: String, required: true },
    accountHolder: { type: String, required: true },
    accountNo: { type: String, required: true },
    ifsc: { type: String, required: true },
    bankName: { type: String, required: true },
    branchName: { type: String, required: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("BankDetails", bankDetailsSchema);
