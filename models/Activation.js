import mongoose from "mongoose";

const activationSchema = new mongoose.Schema({
  memberId: String,
  memberName: String,
  mobileNo: String,
  entryBy: String,
  activationDate: Date,
  package: String,
  status: String,
  transactionNo: String,
});

export default mongoose.model("Activation", activationSchema);
