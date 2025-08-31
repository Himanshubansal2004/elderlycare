

const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  medicineName: { type: String, required: true },
  dosage: { type: String, required: true },
  timing: { type: String, required: true }, // Example: "Morning, Evening"
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true }
});

module.exports = mongoose.model("Prescription", prescriptionSchema);

// const prescriptionSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   medicineName: { type: String, required: true },
//   dosage: { type: String, required: true },
//   timing: { type: String, required: true }, // Example: "Morning, Evening"
//   startDate: { type: Date, required: true },
//   endDate: { type: Date, required: true },
//   status: { type: String, enum: ["ongoing", "missed", "completed"], default: "ongoing" },
//   nextDoseTime: { type: Date }, // ✅ New
//   interval: { type: Number } // ✅ Interval in minutes between doses
// });

