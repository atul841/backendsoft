import express from "express";
import staff from "../models/staff.js";

const router = express.Router();

// ✅ Get all staff
router.get("/", async (req, res) => {
  try {
    const staffs = await staff.find().sort({ _id: -1 });
    res.json(staffs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add new staff
router.post("/", async (req, res) => {
  try {
    const newStaff = new staff(req.body);
    await newStaff.save();
    res.json({ message: "Staff created successfully", staff: newStaff });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Update staff
router.put("/:id", async (req, res) => {
  try {
    const staff = await staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: "Staff updated successfully", staff });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Delete staff
router.delete("/:id", async (req, res) => {
  try {
    await Staff.findByIdAndDelete(req.params.id);
    res.json({ message: "Staff deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Toggle Active/Inactive
router.patch("/:id/status", async (req, res) => {
  try {
    const staff = await staff.findById(req.params.id);
    if (!staff) return res.status(404).json({ message: "Staff not found" });

    staff.status = staff.status === "Active" ? "Inactive" : "Active";
    await staff.save();
    res.json({ message: "Status toggled successfully", staff });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
