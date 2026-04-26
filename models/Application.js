const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  fullname: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String, required: true },
  nationality: { type: String, required: true },
  bankName: { type: String, required: true },
  accountNumber: { type: String, required: true },
  bvn: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Application', applicationSchema);