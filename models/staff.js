import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    code: String,
    staffName: { type: String, required: true },
    fatherName: String,
    mobileNo: { type: String, required: true },
    emailId: String,
    address: String,
    password: String,
    ipAddress: String,
    status: { type: String, default: "Active" },
  },
  { timestamps: true }
);

const Staff = mongoose.model("Staff", staffSchema);

export default Staff;
