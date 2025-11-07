import express from "express";
import Customer from "../models/customerModel.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { memberId, fromDate, toDate, status } = req.query;
  const filter = {};
  if (memberId) filter.memberId = memberId;
  if (status) filter.status = status;
  if (fromDate && toDate)
    filter.createdAt = { $gte: new Date(fromDate), $lte: new Date(toDate) };

  const customers = await Customer.find(filter);
  res.json(customers);
});

export default router;
