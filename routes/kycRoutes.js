import express from "express";
import multer from "multer";
import path from "path";
import KYC from "../models/KYC.js";

const router = express.Router();

// 📁 Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, `${Date.now()}-${file.fieldname}${path.extname(file.originalname)}`),
});
const upload = multer({ storage });

// ✅ POST — Save KYC form data
router.post(
  "/",
  upload.fields([
    { name: "panImage", maxCount: 1 },
    { name: "aadhaarFront", maxCount: 1 },
    { name: "aadhaarBack", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const {
        memberId,
        memberName,   // ✅ added
        accountHolder,
        accountNumber,
        ifsc,
        bankName,
        branchName,
        panNo,
        aadhaarNo,     // ✅ fixed spelling
      } = req.body;

      const panImage = req.files?.panImage?.[0]?.path || "";
      const aadharFront = req.files?.aadhaarFront?.[0]?.path || "";
      const aadharBack = req.files?.aadhaarBack?.[0]?.path || "";

      const newKYC = new KYC({
        memberId,
        memberName, // ✅ now correctly saved
        status: "Pending",
        bankDetails: {
          holder: accountHolder,
          accountNo: accountNumber,
          ifsc,
          bank: bankName,
          branch: branchName,
        },
        panNo,
        panImage,
        aadharNo: aadhaarNo, // ✅ saved with correct field name
        aadharFront,
        aadharBack,
      });

      await newKYC.save();
      res.json({ success: true, message: "KYC submitted successfully" });
    } catch (err) {
      console.error("KYC save error:", err);
      res.status(500).json({ success: false, error: err.message });
    }
  }
);

export default router;
