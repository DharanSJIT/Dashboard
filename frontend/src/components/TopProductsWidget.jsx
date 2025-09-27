import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchTopProducts } from '../services/api';

const TopProductsWidget = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('chart'); // 'chart' or 'list'
  
  useEffect(() => {
    const getTopProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchTopProducts();
        setProducts(data.products);
        setError(null);
      } catch (err) {
        setError('Failed to load top products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    getTopProducts();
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
  
  // Format data for the bar chart
  const chartData = products.map(product => ({
    name: product.title.length > 20 ? product.title.substring(0, 20) + '...' : product.title,
    sales: product.sales
  }));
  
  return (
    <div className="card h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="widget-title">Top Selling Products</h2>
        <div className="flex space-x-2">
          <button 
            className={`px-3 py-1 rounded text-sm ${viewMode === 'chart' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
            onClick={() => setViewMode('chart')}
          >
            Chart
          </button>
          <button 
            className={`px-3 py-1 rounded text-sm ${viewMode === 'list' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
            onClick={() => setViewMode('list')}
          >
            List
          </button>
        </div>
      </div>
      
      {viewMode === 'chart' ? (
        <div className="flex-grow">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis type="number" />
              <YAxis 
                type="category" 
                dataKey="name"
                width={100}
                tick={{ fontSize: 12 }}
              />
              <Tooltip />
              <Bar dataKey="sales" fill="#4f46e5" barSize={20} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-grow overflow-auto">
          <ul className="divide-y divide-gray-100">
            {products.map(product => (
              <li key={product.id} className="py-3 flex items-center space-x-4">
                <div className="flex-shrink-0 h-12 w-12 rounded bg-gray-100 overflow-hidden">
                  <img 
                    src={product.thumbnail} 
                    alt={product.title} 
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.title}</p>
                  <p className="text-sm text-gray-500">${product.price}</p>
                </div>
                <div className="flex-shrink-0 text-primary-700 font-medium">
                  {product.sales} sales
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TopProductsWidget;
