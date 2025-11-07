import mongoose from "mongoose";

const walletSchema = new mongoose.Schema({
  memberId: String,
  name: String,
  depositBalance: Number,
  withdrawBalance: Number,
  entryDate: Date,
});

export default mongoose.model("Wallet", walletSchema);
