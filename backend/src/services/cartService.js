const apiService = require('./apiService');

const cartService = {
  async getCartAbandonment() {
    // Fetch carts data
    const cartsData = await apiService.fetchCarts();
    
    // Total carts created
    const totalCarts = cartsData.total;
    
    // Simulate completed purchases (50-80% of carts)
    const completionRate = 0.5 + Math.random() * 0.3;
    const completedPurchases = Math.floor(totalCarts * completionRate);
    
    // Calculate abandonment rate
    const abandonmentRate = ((totalCarts - completedPurchases) / totalCarts) * 100;
    
    // Simulate previous rate for trend
    const previousRate = abandonmentRate + (Math.random() > 0.5 ? 5 : -5) * Math.random();
    const trend = previousRate > abandonmentRate ? 'down' : 'up';
    const change = Math.abs(previousRate - abandonmentRate).toFixed(1);
    
    return {
      rate: abandonmentRate.toFixed(1),
      trend: trend,
      change: change,
      total: totalCarts,
      abandoned: totalCarts - completedPurchases
    };
  }
};

module.exports = cartService;
