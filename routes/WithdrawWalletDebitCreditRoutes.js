import express from "express";
import WithdrawWalletDebitCredit from "../models/WithdrawWalletDebitCredit.js";

const router = express.Router();

// ✅ POST: Add debit/credit entry
router.post("/", async (req, res) => {
  try {
    const { memberId, name, type, amount, remarks } = req.body;

    if (!memberId || !type || !amount) {
      return res.status(400).json({ message: "All required fields missing!" });
    }

    // Optional: fetch last wallet balance
    const lastRecord = await WithdrawWalletDebitCredit.findOne({ memberId }).sort({ createdAt: -1 });
    let walletBalance = lastRecord ? lastRecord.walletBalance : 0;

    if (type === "credit") walletBalance += Number(amount);
    else if (type === "debit") walletBalance -= Number(amount);

    const newEntry = new WithdrawWalletDebitCredit({
      memberId,
      name,
      type,
      amount,
      remarks,
      walletBalance,
    });

    await newEntry.save();

    res.status(201).json({ message: "Transaction Saved Successfully!", data: newEntry });
  } catch (err) {
    console.error("Error saving transaction:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ GET: Fetch all transactions
router.get("/", async (req, res) => {
  try {
    const records = await WithdrawWalletDebitCredit.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
