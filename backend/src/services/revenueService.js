const apiService = require('./apiService');

const revenueService = {
  async getRevenueData(range) {
    // Fetch carts data from the API
    const cartsData = await apiService.fetchCarts();
    
    // Create a date-based structure for revenue
    const today = new Date();
    let dataPoints = [];
    
    // Generate data based on the range
    switch(range) {
      case 'daily':
        // Last 7 days
        for (let i = 6; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          
          // Use cart data and randomly distribute for the past week
          const dateStr = date.toISOString().split('T')[0];
          // Simulate some randomness in daily revenue
          const baseRevenue = cartsData.carts.reduce((sum, cart) => sum + cart.total, 0) / 10;
          const randomMultiplier = 0.5 + Math.random();
          
          dataPoints.push({
            date: dateStr,
            revenue: Math.round(baseRevenue * randomMultiplier)
          });
        }
        break;
        
      case 'weekly':
        // Last 4 weeks
        for (let i = 3; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - (i * 7));
          
          const dateStr = `Week ${4-i} - ${date.toLocaleString('default', { month: 'short' })}`;
          const baseRevenue = cartsData.carts.reduce((sum, cart) => sum + cart.total, 0) / 4;
          const randomMultiplier = 0.7 + Math.random() * 0.6;
          
          dataPoints.push({
            date: dateStr,
            revenue: Math.round(baseRevenue * randomMultiplier)
          });
        }
        break;
        
      case 'monthly':
      default:
        // Last 6 months
        for (let i = 5; i >= 0; i--) {
          const date = new Date(today);
          date.setMonth(date.getMonth() - i);
          
          const dateStr = date.toLocaleString('default', { month: 'long' });
          const baseRevenue = cartsData.carts.reduce((sum, cart) => sum + cart.total, 0);
          const randomMultiplier = 0.8 + Math.random() * 0.4;
          
          dataPoints.push({
            date: dateStr,
            revenue: Math.round(baseRevenue * randomMultiplier)
          });
        }
        break;
    }
    
    // Calculate total revenue
    const totalRevenue = dataPoints.reduce((sum, point) => sum + point.revenue, 0);
    
    return {
      data: dataPoints,
      total: totalRevenue,
      trend: Math.random() > 0.5 ? 'up' : 'down',
      percentChange: Math.round(Math.random() * 15)
    };
  }
};

module.exports = revenueService;
