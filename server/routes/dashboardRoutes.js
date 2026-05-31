const express = require('express');
const router = express.Router();
const { getDashboardSummary } = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');

// Dashboard summary routes are protected
router.get('/', protect, getDashboardSummary);

module.exports = router;
