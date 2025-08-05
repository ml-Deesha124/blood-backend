const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  patientName: String,
  requiredBloodGroup: String,
  hospital: String,
  contact: String,
  location: String,
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);