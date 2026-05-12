const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  subject: String,
  title: { type: String, required: true },
  submissionDate: Date,
  status: { type: String, enum: ['Pending', 'Submitted', 'Late'], default: 'Pending' },
  notes: String,
}, { timestamps: true });
module.exports = mongoose.model('Assignment', schema);
