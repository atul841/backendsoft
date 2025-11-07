import express from "express";
import InactiveCustomer from "../models/InactiveCustomer.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    let filter = {};

    if (memberId) filter.memberId = memberId;
    if (fromDate && toDate)
      filter.activationDate = { $gte: fromDate, $lte: toDate };

    const customers = await InactiveCustomer.find(filter);
    res.json(customers);
  } catch (error) {
    console.error("Error fetching inactive customers:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
