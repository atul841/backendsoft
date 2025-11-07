import express from "express";
import PendingWithdrawal from "../models/pendingWithdrawalModel.js";

const router = express.Router();

// ✅ GET - Fetch all pending withdrawals (with filters)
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

    const data = await PendingWithdrawal.find(filter).sort({ entryDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching pending withdrawals:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ POST - Add a test record
router.post("/", async (req, res) => {
  try {
    const withdrawal = new PendingWithdrawal(req.body);
    await withdrawal.save();
    res.status(201).json({ message: "Pending withdrawal added successfully!" });
  } catch (error) {
    console.error("Error saving withdrawal:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
