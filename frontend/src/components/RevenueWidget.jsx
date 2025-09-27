import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchRevenue } from '../services/api';
import { RiArrowUpSLine, RiArrowDownSLine } from 'react-icons/ri';

const RevenueWidget = () => {
  const [revenue, setRevenue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('monthly');
  
  useEffect(() => {
    const getRevenueData = async () => {
      try {
        setLoading(true);
        const data = await fetchRevenue(timeRange);
        setRevenue(data);
        setError(null);
      } catch (err) {
        setError('Failed to load revenue data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    getRevenueData();
  }, [timeRange]);
  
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
  
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  });
  
  return (
    <div className="card h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="widget-title">Sales Revenue</h2>
        <div className="flex space-x-2">
          <button 
            className={`px-3 py-1 rounded text-sm ${timeRange === 'daily' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
            onClick={() => setTimeRange('daily')}
          >
            Daily
          </button>
          <button 
            className={`px-3 py-1 rounded text-sm ${timeRange === 'weekly' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
            onClick={() => setTimeRange('weekly')}
          >
            Weekly
          </button>
          <button 
            className={`px-3 py-1 rounded text-sm ${timeRange === 'monthly' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-600'}`}
            onClick={() => setTimeRange('monthly')}
          >
            Monthly
          </button>
        </div>
      </div>
      
      <div className="flex items-baseline mb-6">
        <h3 className="text-2xl font-bold mr-3">{formatter.format(revenue.total)}</h3>
        <div className={`flex items-center ${revenue.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {revenue.trend === 'up' ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
          <span className="text-sm">{revenue.percentChange}%</span>
        </div>
      </div>
      
      <div className="flex-grow">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenue.data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              formatter={(value) => [`$${value}`, 'Revenue']}
              contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                padding: '10px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#4f46e5" 
              fill="#e0e7ff" 
              strokeWidth={2} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueWidget;
