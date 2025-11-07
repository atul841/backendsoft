import express from "express";
import DirectReport from "../models/DirectReport.js";

const router = express.Router();

// 🟢 GET all direct reports with filters
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate, status } = req.query;
    const filter = {};

    if (memberId) {
      filter.memberId = { $regex: memberId, $options: "i" };
    }

    if (status) {
      filter.status = status;
    }

    if (fromDate && toDate) {
      filter.regDate = { $gte: fromDate, $lte: toDate };
    }

    console.log("🔍 Filter applied:", filter);
    const data = await DirectReport.find(filter);
    res.json(data);
  } catch (error) {
    console.error("❌ Error fetching Direct Reports:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
