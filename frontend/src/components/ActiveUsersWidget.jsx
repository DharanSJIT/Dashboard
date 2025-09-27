import React, { useState, useEffect } from 'react';
import { fetchActiveUsers } from '../services/api';
import { RiArrowUpSLine, RiArrowDownSLine, RiUserLine } from 'react-icons/ri';

const ActiveUsersWidget = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const getUserData = async () => {
      try {
        setLoading(true);
        const data = await fetchActiveUsers();
        setUserData(data);
                setError(null);
      } catch (err) {
        setError('Failed to load user data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    getUserData();
    
    // Update active users every 30 seconds to simulate real-time activity
    const interval = setInterval(() => {
      getUserData();
    }, 30000);
    
    return () => clearInterval(interval);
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
  
  return (
    <div className="card h-full flex flex-col">
      <h2 className="widget-title">Active Users</h2>
      
      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mb-4">
          <RiUserLine className="text-primary-600 text-4xl" />
        </div>
        
        <div className="text-4xl font-bold text-gray-800 mb-2">
          {userData.active}
        </div>
        
        <div className="text-sm text-gray-500 mb-2">
          out of {userData.total} total users
        </div>
        
        <div className={`flex items-center ${userData.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
          {userData.trend === 'up' ? <RiArrowUpSLine /> : <RiArrowDownSLine />}
          <span>{Math.abs(userData.growth)}% from last period</span>
        </div>
      </div>
    </div>
  );
};

export default ActiveUsersWidget;
