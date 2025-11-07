import mongoose from "mongoose";

const qrMasterSchema = new mongoose.Schema({
  name: String,
  qr: String, // filename of uploaded QR
  currency: String,
  address: String,
  ip: String,
  date: String,
});

export default mongoose.model("QrMaster", qrMasterSchema);
