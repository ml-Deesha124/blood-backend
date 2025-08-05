const Request = require('../models/Request');

exports.createRequest = async (req, res) => {
  try {
    const request = new Request(req.body);
    await request.save();
    res.status(201).json({ message: 'Blood request submitted', request });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllRequests = async (req, res) => {
  const requests = await Request.find();
  res.json(requests);
};