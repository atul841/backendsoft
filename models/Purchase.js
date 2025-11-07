import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
  memberId: String,
  name: String,
  amount: Number,
  gst: Number,
  gstAmount: Number,
  finalPayable: Number,
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Purchase", purchaseSchema);
