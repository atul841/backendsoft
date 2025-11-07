import express from "express";
import LoginBlockedCustomer from "../models/LoginBlockedCustomer.js";

const router = express.Router();

// ✅ Get all blocked customers
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate, status } = req.query;
    let filter = {};

    if (memberId) filter.memberId = memberId;
    if (status) filter.status = status;
    if (fromDate && toDate)
      filter.activationDate = { $gte: fromDate, $lte: toDate };

    const customers = await LoginBlockedCustomer.find(filter);
    res.json(customers);
  } catch (error) {
    console.error("Error fetching customers:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Unblock a customer by memberId
router.put("/unblock/:memberId", async (req, res) => {
  try {
    const { memberId } = req.params;
    const updated = await LoginBlockedCustomer.findOneAndUpdate(
      { memberId },
      { status: "Active" },
      { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer unblocked successfully", updated });
  } catch (error) {
    console.error("Error unblocking customer:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
