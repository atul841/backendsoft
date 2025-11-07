// routes/depositWalletRoutes.js
import express from "express";
import DepositWalletTransaction from "../models/DepositWalletTransaction.js";

const router = express.Router();

// ✅ GET transactions (filter by memberId, date range)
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

    const transactions = await DepositWalletTransaction.find(filter).sort({
      entryDate: -1,
    });
    res.json(transactions);
  } catch (error) {
    console.error("Error fetching deposit transactions:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// ✅ POST (for adding dummy or manual data)
router.post("/", async (req, res) => {
  try {
    const newTx = new DepositWalletTransaction(req.body);
    await newTx.save();
    res.status(201).json(newTx);
  } catch (error) {
    console.error("Error adding transaction:", error);
    res.status(500).json({ message: "Failed to add transaction" });
  }
});

export default router;
