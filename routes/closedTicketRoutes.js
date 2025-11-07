import express from "express";
import ClosedTicket from "../models/closedTicketModel.js";

const router = express.Router();

// 🔹 GET (with filters)
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) filter.memberId = { $regex: memberId, $options: "i" };

    if (fromDate && toDate) {
      filter.entryDate = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const tickets = await ClosedTicket.find(filter).sort({ entryDate: -1 });
    res.json(tickets);
  } catch (error) {
    console.error("Error fetching closed tickets:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔹 POST (add closed ticket manually)
router.post("/", async (req, res) => {
  try {
    const newTicket = new ClosedTicket(req.body);
    await newTicket.save();
    res.status(201).json({ message: "Closed ticket added successfully" });
  } catch (error) {
    console.error("Error adding closed ticket:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
