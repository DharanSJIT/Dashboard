import React, { useState, useEffect } from 'react';
import { fetchCartAbandonment } from '../services/api';
import { RiArrowUpSLine, RiArrowDownSLine, RiShoppingCartLine } from 'react-icons/ri';

const CartAbandonmentWidget = () => {
  const [cartData, setCartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const getCartData = async () => {
      try {
        setLoading(true);
        const data = await fetchCartAbandonment();
        setCartData(data);
        setError(null);
      } catch (err) {
        setError('Failed to load cart data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    getCartData();
  }, []);
  
  if (loading) {
    return (
      <div className="card h-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="card h-full flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }
  
  // For cart abandonment, a lower rate is better (downward trend is positive)
  const isPositiveTrend = cartData.trend === 'down';
  
  return (
    <div className="card h-full flex flex-col">
      <h2 className="widget-title">Cart Abandonment Rate</h2>
      
      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mb-4">
          <RiShoppingCartLine className="text-primary-600 text-4xl" />
        </div>
        
        <div className="text-4xl font-bold text-gray-800 mb-2">
          {cartData.rate}%
        </div>
        
        <div className="text-sm text-gray-500 mb-2">
          {cartData.abandoned} abandoned carts
        </div>
        
        <div className={`flex items-center ${isPositiveTrend ? 'text-green-500' : 'text-red-500'}`}>
          {isPositiveTrend ? <RiArrowDownSLine /> : <RiArrowUpSLine />}
          <span>{cartData.change}% from last period</span>
        </div>
      </div>
    </div>
  );
};

export default CartAbandonmentWidget;
