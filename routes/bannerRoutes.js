import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import Banner from "../models/Banner.js";

const router = express.Router();
const uploadDir = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Create
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { ip, date } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const banner = await Banner.create({ imageUrl, ip, date });
    res.json(banner);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all
router.get("/", async (req, res) => {
  const banners = await Banner.find().sort({ createdAt: -1 });
  res.json(banners);
});

// Update
router.put("/:id", upload.single("image"), async (req, res) => {
  const { ip, date } = req.body;
  const update = { ip, date };
  if (req.file) update.imageUrl = `/uploads/${req.file.filename}`;
  const banner = await Banner.findByIdAndUpdate(req.params.id, update, { new: true });
  res.json(banner);
});

// Delete
router.delete("/:id", async (req, res) => {
  await Banner.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

export default router;
