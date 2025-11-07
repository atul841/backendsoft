import express from "express";
import ApprovedWithdrawal from "../models/approvedWithdrawalModel.js";

const router = express.Router();

// ✅ GET - Fetch all approved withdrawals (with filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) {
      filter.memberId = { $regex: memberId, $options: "i" };
    }

    if (fromDate && toDate) {
      filter.approveDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const data = await ApprovedWithdrawal.find(filter).sort({ approveDate: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching approved withdrawals:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ POST - Add a test record
router.post("/", async (req, res) => {
  try {
    const record = new ApprovedWithdrawal(req.body);
    await record.save();
    res.status(201).json({ message: "Approved withdrawal added!" });
  } catch (error) {
    console.error("Error saving record:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
