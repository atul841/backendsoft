import express from "express";
import ActiveCustomer from "../models/ActiveCustomer.js";

const router = express.Router();

// GET all customers or filter by memberId / date
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    let filter = {};

    if (memberId) filter.memberId = memberId;
    if (fromDate && toDate)
      filter.activationDate = { $gte: fromDate, $lte: toDate };

    const customers = await ActiveCustomer.find(filter);
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
