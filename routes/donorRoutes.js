const express = require('express');
const router = express.Router();
const { createDonor, getAllDonors } = require('../controllers/donorControllers');

router.post('/', createDonor);
router.get('/', getAllDonors);

module.exports = router;