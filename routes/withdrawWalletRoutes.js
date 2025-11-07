import express from "express";
import WithdrawWalletTransaction from "../models/WithdrawWalletTransaction.js";

const router = express.Router();

// POST: Add a new debit/credit entry
router.post("/", async (req, res) => {
  try {
    const { memberId, name, type, amount, remarks } = req.body;

    if (!memberId || !type || !amount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Get last balance (optional logic)
    const lastEntry = await WithdrawWalletTransaction.findOne({ memberId })
      .sort({ createdAt: -1 });

    let walletBalance = lastEntry ? lastEntry.walletBalance : 0;

    if (type === "Credit") walletBalance += Number(amount);
    else if (type === "Debit") walletBalance -= Number(amount);

    const newTransaction = new WithdrawWalletTransaction({
      memberId,
      name,
      type,
      amount,
      remarks,
      walletBalance,
    });

    await newTransaction.save();
    res.status(201).json({ message: "Transaction saved successfully", newTransaction });
  } catch (err) {
    console.error("Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

// GET: Fetch all transactions
router.get("/", async (req, res) => {
  try {
    const transactions = await WithdrawWalletTransaction.find().sort({ createdAt: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
