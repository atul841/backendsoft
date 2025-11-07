import mongoose from "mongoose";

const ActiveCustomerSchema = new mongoose.Schema({
  memberId: String,
  name: String,
  mobile: String,
  email: String,
  referralId: String,
  status: String,
  activationDate: String,
  regDate: String,
});

export default mongoose.model("ActiveCustomer", ActiveCustomerSchema);
