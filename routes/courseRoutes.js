import express from "express";
import Customer from "../models/customerModel.js";

const router = express.Router();

// ✅ GET all customers with optional filters
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate, status } = req.query;
    const filter = {};

    if (memberId) filter.memberId = { $regex: memberId, $options: "i" };
    if (status) filter.status = status;

    if (fromDate || toDate) {
      filter.createdAt = {};
      if (fromDate) filter.createdAt.$gte = new Date(fromDate);
      if (toDate) {
        const to = new Date(toDate);
        to.setDate(to.getDate() + 1);
        filter.createdAt.$lte = to;
      }
    }

    const customers = await Customer.find(filter).sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: "Error fetching customers", error: err });
  }
});

// ✅ POST create new customer
router.post("/", async (req, res) => {
  try {
    const customer = new Customer(req.body);
    const saved = await customer.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: "Error creating customer", error: err });
  }
});

export default router;
