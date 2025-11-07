// routes/pendingFundRoutes.js
import express from "express";
import PendingFund from "../models/PendingFund.js";

const router = express.Router();

// ✅ GET all pending funds with filters (memberId, fromDate, toDate)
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

    const funds = await PendingFund.find(filter).sort({ entryDate: -1 });
    res.json(funds);
  } catch (error) {
    console.error("Error fetching pending funds:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ POST (to add new pending fund manually)
router.post("/", async (req, res) => {
  try {
    const newFund = new PendingFund(req.body);
    await newFund.save();
    res.status(201).json(newFund);
  } catch (error) {
    console.error("Error adding pending fund:", error);
    res.status(500).json({ message: "Failed to add record" });
  }
});

export default router;
