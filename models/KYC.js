import mongoose from "mongoose";

const KYCSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  memberName: { type: String, default: "" },
  status: { type: String, default: "Pending" },
  bankDetails: {
    holder: { type: String, default: "" },
    accountNo: { type: String, default: "" },
    ifsc: { type: String, default: "" },
    bank: { type: String, default: "" },
    branch: { type: String, default: "" },
  },
  panNo: { type: String, default: "" },
  panImage: { type: String, default: "" },
  aadharNo: { type: String, default: "" },
  aadharFront: { type: String, default: "" },
  aadharBack: { type: String, default: "" },
  date: { type: Date, default: Date.now },
});

export default mongoose.model("KYC", KYCSchema);
