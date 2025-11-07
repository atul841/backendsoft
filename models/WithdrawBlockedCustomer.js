import mongoose from "mongoose";

const withdrawBlockedCustomerSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  name: { type: String, required: true },
  mobile: { type: String },
  email: { type: String },
  referralId: { type: String },
  status: { type: String, enum: ["Active", "InActive"], default: "InActive" },
  activationDate: { type: String }, // or Date type if you prefer
  regDate: { type: String },
  isWithdrawBlocked: { type: Boolean, default: true },
});

export default mongoose.model("WithdrawBlockedCustomer", withdrawBlockedCustomerSchema);
