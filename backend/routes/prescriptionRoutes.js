const express = require("express");
const router = express.Router();
const Prescription = require("../models/prescriptionModel");

// Get all prescriptions for a user
router.get("/:userId", async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ userId: req.params.userId });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: "Error fetching prescriptions" });
  }
});

// Add a new prescription
router.post("/", async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    res.status(201).json(prescription);
  } catch (error) {
    res.status(500).json({ message: "Error adding prescription" });
  }
});

module.exports = router;
