import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    memberId: { type: String, required: true, unique: true },
    memberName: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    transaction: { type: String, default: "N/A" },
    status: {
      type: String,
      enum: ["active", "blocked", "pending"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Customer", customerSchema);
