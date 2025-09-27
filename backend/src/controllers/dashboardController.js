const revenueService = require('../services/revenueService');
const productsService = require('../services/productsService');
const usersService = require('../services/usersService');
const cartService = require('../services/cartService');
const logger = require('../utils/logger');

const dashboardController = {
  // Use this syntax for methods in an object
  getRevenue: async (req, res) => {
    try {
      const range = req.query.range || 'monthly';
      const validRanges = ['daily', 'weekly', 'monthly'];
      
      if (!validRanges.includes(range)) {
        return res.status(400).json({ 
          error: 'Invalid range parameter. Use daily, weekly, or monthly.' 
        });
      }
      
      const revenueData = await revenueService.getRevenueData(range);
      return res.json(revenueData);
    } catch (error) {
      logger.error('Revenue endpoint error:', error);
      return res.status(500).json({ error: 'Failed to fetch revenue data' });
    }
  },
  
  getTopProducts: async (req, res) => {
    try {
      const topProducts = await productsService.getTopProducts();
      return res.json(topProducts);
    } catch (error) {
      logger.error('Top products endpoint error:', error);
      return res.status(500).json({ error: 'Failed to fetch top products data' });
    }
  },
  
  getActiveUsers: async (req, res) => {
    try {
      const activeUsers = await usersService.getActiveUsers();
      return res.json(activeUsers);
    } catch (error) {
      logger.error('Active users endpoint error:', error);
      return res.status(500).json({ error: 'Failed to fetch active users data' });
    }
  },
  
  getCartAbandonment: async (req, res) => {
    try {
      const abandonmentData = await cartService.getCartAbandonment();
      return res.json(abandonmentData);
    } catch (error) {
      logger.error('Cart abandonment endpoint error:', error);
      return res.status(500).json({ error: 'Failed to fetch cart abandonment data' });
    }
  }
};

module.exports = dashboardController;
