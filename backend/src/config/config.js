require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5000,
  apiUrls: {
    products: process.env.API_URL_PRODUCTS || 'https://dummyjson.com/products',
    carts: process.env.API_URL_CARTS || 'https://dummyjson.com/carts',
    users: process.env.API_URL_USERS || 'https://dummyjson.com/users'
  }
};
