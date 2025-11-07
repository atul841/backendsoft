import express from "express";
import QuestionOption from "../models/questionOptionModel.js";

const router = express.Router();

// Create new option
router.post("/", async (req, res) => {
  try {
    const newOption = new QuestionOption(req.body);
    await newOption.save();
    res.status(201).json(newOption);
  } catch (error) {
    res.status(500).json({ message: "Error creating option", error });
  }
});

// Get all options
router.get("/", async (req, res) => {
  try {
    const options = await QuestionOption.find();
    res.json(options);
  } catch (error) {
    res.status(500).json({ message: "Error fetching options", error });
  }
});

// Update option
router.put("/:id", async (req, res) => {
  try {
    const updated = await QuestionOption.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating option", error });
  }
});

// Delete option
router.delete("/:id", async (req, res) => {
  try {
    await QuestionOption.findByIdAndDelete(req.params.id);
    res.json({ message: "Option deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting option", error });
  }
});

export default router;
