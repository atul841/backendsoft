import express from "express";
import Activation from "../models/Activation.js";

const router = express.Router();

// Fetch Activation Reports
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate, status } = req.query;
    const filter = {};

    if (memberId) filter.memberId = memberId;
    if (status) filter.status = status;

    if (fromDate || toDate) {
      filter.activationDate = {};
      if (fromDate) filter.activationDate.$gte = new Date(fromDate);
      if (toDate) filter.activationDate.$lte = new Date(toDate);
    }

    const data = await Activation.find(filter).sort({ activationDate: -1 });
    res.json(data);
  } catch (err) {
    console.error("Error fetching report:", err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
