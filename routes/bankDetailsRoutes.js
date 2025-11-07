import express from "express";
import BankDetails from "../models/bankDetailsModel.js";

const router = express.Router();

// ✅ Get all bank details with optional filters
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) filter.memberId = { $regex: memberId, $options: "i" };

    if (fromDate || toDate) {
      filter.date = {};
      if (fromDate) filter.date.$gte = new Date(fromDate);
      if (toDate) {
        const to = new Date(toDate);
        to.setDate(to.getDate() + 1);
        filter.date.$lte = to;
      }
    }

    const details = await BankDetails.find(filter).sort({ date: -1 });
    res.json(details);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bank details", error: err });
  }
});

// ✅ Add new bank details
router.post("/", async (req, res) => {
  try {
    const newDetails = new BankDetails(req.body);
    const saved = await newDetails.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Error saving bank details", error: err });
  }
});

export default router;
