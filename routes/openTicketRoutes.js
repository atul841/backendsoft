import express from "express";
import OpenTicket from "../models/openTicketModel.js";

const router = express.Router();

// 🔹 GET with filters
router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate } = req.query;
    const filter = {};

    if (memberId) filter.memberId = { $regex: memberId, $options: "i" };

    if (fromDate && toDate) {
      filter.createdAt = {
        $gte: new Date(fromDate),
        $lte: new Date(toDate),
      };
    }

    const data = await OpenTicket.find(filter).sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    console.error("Error fetching open tickets:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

// 🔹 POST (to add ticket manually)
router.post("/", async (req, res) => {
  try {
    const newTicket = new OpenTicket(req.body);
    await newTicket.save();
    res.status(201).json({ message: "Ticket added successfully" });
  } catch (error) {
    console.error("Error adding ticket:", error);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
