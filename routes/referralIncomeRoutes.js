import express from "express";
import ReferralIncome from "../models/referralIncomeModel.js";

const router = express.Router();

// 🔹 GET all Referral Income (with optional filters)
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

    const data = await ReferralIncome.find(filter).sort({ incomeDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching Referral Income:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔹 POST (for testing)
router.post("/", async (req, res) => {
  try {
    const record = new ReferralIncome(req.body);
    await record.save();
    res.status(201).json({ message: "Referral Income Added Successfully" });
  } catch (error) {
    console.error("Error adding Referral Income:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
