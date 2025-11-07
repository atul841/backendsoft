// routes/approvedFundRoutes.js
import express from "express";
import ApprovedFund from "../models/ApprovedFund.js";

const router = express.Router();

// ✅ GET (Fetch approved funds with filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = { status: "Approved" };

    if (memberId) filter.memberId = memberId;
    if (fromDate || toDate) {
      filter.entryDate = {};
      if (fromDate) filter.entryDate.$gte = new Date(fromDate);
      if (toDate) filter.entryDate.$lte = new Date(toDate);
    }

    const funds = await ApprovedFund.find(filter).sort({ entryDate: -1 });
    res.json(funds);
  } catch (error) {
    console.error("Error fetching approved funds:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ POST (Add new approved fund manually)
router.post("/", async (req, res) => {
  try {
    const fund = new ApprovedFund(req.body);
    await fund.save();
    res.status(201).json(fund);
  } catch (error) {
    console.error("Error adding approved fund:", error);
    res.status(500).json({ message: "Failed to add fund" });
  }
});

export default router;
