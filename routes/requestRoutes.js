const express = require('express');
const router = express.Router();
const { createRequest, getAllRequests } = require('../controllers/requestControllers');

router.post('/', createRequest);
router.get('/', getAllRequests);

module.exports = router;