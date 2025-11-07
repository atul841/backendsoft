import express from "express";
import WithdrawBlockedCustomer from "../models/WithdrawBlockedCustomer.js";

const router = express.Router();

// 🟢 Get Withdraw Blocked Customers (with filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate, status } = req.query;
    const filter = { isWithdrawBlocked: true };

    if (memberId) {
      filter.memberId = { $regex: memberId, $options: "i" }; // partial search
    }

    if (status) {
      filter.status = status;
    }

    if (fromDate && toDate) {
      filter.regDate = { $gte: fromDate, $lte: toDate }; // works with string dates
    }

    console.log("🔍 Search filter:", filter);

    const data = await WithdrawBlockedCustomer.find(filter);
    res.json(data);
  } catch (error) {
    console.error("Error fetching Withdraw Blocked Customers:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

export default router;
