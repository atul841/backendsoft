import express from "express";
import LearnEarnIncome from "../models/learnEarnModel.js";

const router = express.Router();

// 🔹 GET all income reports (with optional filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) {
      filter.memberId = { $regex: memberId, $options: "i" };
    }

    if (fromDate && toDate) {
      filter.incomeDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const data = await LearnEarnIncome.find(filter).sort({ incomeDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching Learn & Earn data:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// 🔹 POST (for inserting test data)
router.post("/", async (req, res) => {
  try {
    const record = new LearnEarnIncome(req.body);
    await record.save();
    res.status(201).json({ message: "Learn & Earn Income Added!" });
  } catch (error) {
    console.error("Error saving record:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
