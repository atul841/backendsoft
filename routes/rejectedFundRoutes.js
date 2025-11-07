import express from "express";
import RejectedFund from "../models/rejectedFundModel.js";

const router = express.Router();

// ✅ GET - Fetch Rejected Fund Data (with optional filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) {
      filter.memberId = { $regex: memberId, $options: "i" };
    }

    if (fromDate && toDate) {
      filter.entryDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const data = await RejectedFund.find(filter).sort({ entryDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching rejected funds:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ POST - Add Rejected Fund Record (for testing)
router.post("/", async (req, res) => {
  try {
    const fund = new RejectedFund(req.body);
    await fund.save();
    res.status(201).json({ message: "Rejected Fund added successfully!" });
  } catch (error) {
    console.error("Error adding fund:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
