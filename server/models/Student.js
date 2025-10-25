const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  dob: { type: String },
  email: { type: String, required: true, trim: true },
  contact: { type: String, required: true, trim: true },
  grade: { type: String, required: true, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Student', StudentSchema);
