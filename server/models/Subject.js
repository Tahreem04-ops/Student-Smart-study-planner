const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  subjectName: { type: String, required: true },
  studyHours: { type: Number, default: 0 },
  studyTime: String,
  duration: Number,
  notes: String,
}, { timestamps: true });
module.exports = mongoose.model('Subject', schema);
