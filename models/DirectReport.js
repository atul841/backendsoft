import mongoose from "mongoose";

const directReportSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String, required: true },
  mobile: { type: String },
  email: { type: String },
  referralId: { type: String },
  referralName: { type: String },
  package: { type: String },
  status: { type: String, enum: ["Active", "InActive"], default: "InActive" },
  activationDate: { type: String },
  regDate: { type: String },
});

export default mongoose.model("DirectReport", directReportSchema);
