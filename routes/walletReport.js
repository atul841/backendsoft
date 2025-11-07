import express from "express";
import Wallet from "../models/Wallet.js";

const router = express.Router();

// Get Wallet Report (with optional filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) filter.memberId = memberId;

    if (fromDate || toDate) {
      filter.entryDate = {};
      if (fromDate) filter.entryDate.$gte = new Date(fromDate);
      if (toDate) filter.entryDate.$lte = new Date(toDate);
    }

    const data = await Wallet.find(filter).sort({ entryDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching wallet report:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
