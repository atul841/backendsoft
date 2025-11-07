// routes/levelTeamReport.js
import express from "express";
import LevelTeam from "../models/LevelTeam.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { memberId, fromDate, toDate, status } = req.query;
    let query = {};

    if (memberId) query.memberId = memberId;
    if (status) query.status = status;
    if (fromDate && toDate)
      query.regDate = { $gte: fromDate, $lte: toDate };

    const levels = await LevelTeam.find(query);
    res.json(levels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
