import express from "express";
import AdminNotification from "../models/AdminNotification.js";

const router = express.Router();

// ✅ Create new notification
router.post("/", async (req, res) => {
  try {
    const { title, memberId, message } = req.body;
    const note = await AdminNotification.create({
      title,
      memberId: memberId || "-",
      message,
      memberName: "Unknown",
      ip: req.ip,
    });
    res.json({ success: true, message: "Notification added successfully", note });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ✅ Get all notifications
router.get("/", async (req, res) => {
  try {
    const notes = await AdminNotification.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ success: false, message: "Failed to fetch data" });
  }
});

// ✅ Update a notification
router.put("/:id", async (req, res) => {
  try {
    const note = await AdminNotification.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message: "Notification updated", note });
  } catch (err) {
    res.status(500).json({ success: false, message: "Update failed" });
  }
});

// ✅ Delete a notification
router.delete("/:id", async (req, res) => {
  try {
    await AdminNotification.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Notification deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Delete failed" });
  }
});

export default router;
