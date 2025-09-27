const express = require('express');
const dashboardController = require('../controllers/dashboardController');

const router = express.Router();

// Add a simple test endpoint
router.get('/test', (req, res) => {
  res.json({ success: true, message: 'API test endpoint is working' });
});

// Dashboard API routes
router.get('/revenue', dashboardController.getRevenue);
router.get('/top-products', dashboardController.getTopProducts);
router.get('/active-users', dashboardController.getActiveUsers);
router.get('/cart-abandonment', dashboardController.getCartAbandonment);

module.exports = router;
