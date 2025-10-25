const mongoose = require('mongoose');

const TeacherSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  subjects: { type: String, default: '' },
  bio: { type: String, default: '' },
  imageUrl: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Teacher', TeacherSchema);
