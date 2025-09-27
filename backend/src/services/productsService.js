const apiService = require('./apiService');

const productsService = {
  async getTopProducts() {
    // Fetch products and carts
    const [productsData, cartsData] = await Promise.all([
      apiService.fetchProducts(),
      apiService.fetchCarts()
    ]);
    
    // Create a map to count product sales
    const productSalesMap = {};
    
    // Count product occurrences in carts
    cartsData.carts.forEach(cart => {
      cart.products.forEach(product => {
        if (productSalesMap[product.id]) {
          productSalesMap[product.id] += product.quantity;
        } else {
          productSalesMap[product.id] = product.quantity;
        }
      });
    });
    
    // Transform into array of products with sales
    const productsWithSales = productsData.products
      .map(product => {
        return {
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          sales: productSalesMap[product.id] || 0,
          revenue: (productSalesMap[product.id] || 0) * product.price
        };
      })
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5);  // Get top 5
      
    return {
      products: productsWithSales,
      totalSales: productsWithSales.reduce((sum, product) => sum + product.sales, 0)
    };
  }
};

module.exports = productsService;
