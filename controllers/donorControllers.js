const Donor = require('../models/Donor');

exports.createDonor = async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json({ message: 'Donor registered successfully', donor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllDonors = async (req, res) => {
  const donors = await Donor.find();
  res.json(donors);
};