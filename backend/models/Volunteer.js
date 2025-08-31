const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    availability: { type: String, required: true },
    skills: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Volunteer', VolunteerSchema);