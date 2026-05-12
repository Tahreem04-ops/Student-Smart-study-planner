const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  subject: { type: String, required: true },
  examDate: { type: Date, required: true },
  notes: String,
}, { timestamps: true });
module.exports = mongoose.model('Exam', schema);
