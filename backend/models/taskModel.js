// const mongoose = require('mongoose');

// const TaskSchema = new mongoose.Schema({
//     title: { type: String, required: true },
//     description: { type: String },
//     status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
//     assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
//     createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
// }, { timestamps: true });

// module.exports = mongoose.model('Task', TaskSchema);

// const mongoose = require("mongoose");

// const taskSchema = new mongoose.Schema({
//   userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   title: { type: String, required: true },
//   description: { type: String },
//   date: { type: Date, required: true },
//   notified: { type: Boolean, default: false }
// });

// module.exports = mongoose.model("Task", taskSchema);
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  title: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  notified: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("Task", taskSchema);

