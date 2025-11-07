import express from "express";
import Purchase from "../models/Purchase.js";

const router = express.Router();

// POST - Save new purchase activation
router.post("/", async (req, res) => {
  try {
    const purchase = new Purchase(req.body);
    await purchase.save();
    res.status(201).json(purchase);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// (Optional) GET - fetch all activations
router.get("/", async (req, res) => {
  try {
    const all = await Purchase.find();
    res.json(all);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
