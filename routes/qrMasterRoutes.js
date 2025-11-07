import express from "express";
import multer from "multer";
import QrMaster from "../models/QrMaster.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// POST - Create
router.post("/", upload.single("qr"), async (req, res) => {
  try {
    const newData = await QrMaster.create({
      name: req.body.name,
      currency: req.body.currency,
      address: req.body.address,
      qr: req.file?.filename || "",
      ip: req.ip,
      date: new Date().toLocaleString(),
    });
    res.json(newData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET - All
router.get("/", async (req, res) => {
  const data = await QrMaster.find();
  res.json(data);
});

// PUT - Update
router.put("/:id", upload.single("qr"), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      currency: req.body.currency,
      address: req.body.address,
      ip: req.ip,
      date: new Date().toLocaleString(),
    };
    if (req.file) updateData.qr = req.file.filename;
    const updated = await QrMaster.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE - Remove
router.delete("/:id", async (req, res) => {
  await QrMaster.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

export default router;
