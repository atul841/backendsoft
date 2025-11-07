import express from "express";
import AdminWithdrawTransaction from "../models/AdminWithdrawTransaction.js";

const router = express.Router();

// ✅ POST: Add a new transaction
router.post("/", async (req, res) => {
  try {
    const { memberId, name, type, amount, remark, walletType } = req.body;

    if (!memberId || !type || !amount) {
      return res.status(400).json({ message: "All required fields missing!" });
    }

    const transactionNo = "TXN" + Date.now();
    const newTx = new AdminWithdrawTransaction({
      memberId,
      name,
      type,
      amount,
      remark,
      walletType,
      transactionNo,
    });

    await newTx.save();
    res.status(201).json({ message: "Transaction saved successfully!", data: newTx });
  } catch (err) {
    console.error("Error saving transaction:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ GET: Fetch transactions (with optional filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) filter.memberId = memberId;
    if (fromDate && toDate) {
      filter.entryDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const transactions = await AdminWithdrawTransaction.find(filter).sort({ entryDate: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
