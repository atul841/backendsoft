import express from "express";
import RejectedWithdrawal from "../models/rejectedWithdrawalModel.js";

const router = express.Router();

// 🔹 GET all rejected withdrawals (with filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) {
      filter.memberId = { $regex: memberId, $options: "i" };
    }

    if (fromDate && toDate) {
      filter.rejectDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const data = await RejectedWithdrawal.find(filter).sort({ rejectDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching rejected withdrawals:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔹 POST (for testing/demo)
router.post("/", async (req, res) => {
  try {
    const record = new RejectedWithdrawal(req.body);
    await record.save();
    res.status(201).json({ message: "Rejected withdrawal added!" });
  } catch (error) {
    console.error("Error saving record:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
