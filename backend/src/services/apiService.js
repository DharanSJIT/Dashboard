const axios = require('axios');
const config = require('../config/config');
const logger = require('../utils/logger');

const apiService = {
  async fetchProducts() {
    try {
      const response = await axios.get(config.apiUrls.products);
      return response.data;
    } catch (error) {
      logger.error('Error fetching products:', error);
      throw error;
    }
  },

  async fetchCarts() {
    try {
      const response = await axios.get(config.apiUrls.carts);
      return response.data;
    } catch (error) {
      logger.error('Error fetching carts:', error);
      throw error;
    }
  },

  async fetchUsers() {
    try {
      const response = await axios.get(config.apiUrls.users);
      return response.data;
    } catch (error) {
      logger.error('Error fetching users:', error);
      throw error;
    }
  }
};

module.exports = apiService;
