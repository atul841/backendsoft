import mongoose from "mongoose";

const adminNotificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    memberId: { type: String, default: "-" },
    memberName: { type: String, default: "Unknown" },
    message: { type: String, required: true },
    ip: { type: String, default: "127.0.0.1" },
  },
  { timestamps: true }
);

const AdminNotification = mongoose.model("AdminNotification", adminNotificationSchema);
export default AdminNotification;
