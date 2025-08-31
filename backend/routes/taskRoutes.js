const express = require("express");
const router = express.Router();
const Task = require("../models/taskModel");

// Create Task
router.post("/", async (req, res) => {
  try {
    const { userId, title, date } = req.body;

    if (!userId || !title || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newTask = new Task({ userId, title, date });
    await newTask.save();

    res.status(201).json({ message: "Task added successfully", task: newTask });
  } catch (error) {
    console.error("Error adding task:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get All Tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
