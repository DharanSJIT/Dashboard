const apiService = require('./apiService');

const usersService = {
  async getActiveUsers() {
    // Fetch users data
    const usersData = await apiService.fetchUsers();
    
    // Calculate total users
    const totalUsers = usersData.users.length;
    
    // Simulate active users (30-70% of total users)
    const activeRatio = 0.3 + Math.random() * 0.4;
    const activeUsers = Math.floor(totalUsers * activeRatio);
    
    // Simulate growth
    const growth = Math.random() > 0.5 
      ? Math.floor(Math.random() * 10) 
      : -Math.floor(Math.random() * 10);
    
    return {
      total: totalUsers,
      active: activeUsers,
      growth: growth,
      trend: growth >= 0 ? 'up' : 'down'
    };
  }
};

module.exports = usersService;
