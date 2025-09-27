import React from 'react';
import { useAuth } from '../context/AuthContext';
import { RiNotification3Line, RiUser3Line } from 'react-icons/ri';

const Header = () => {
  const { currentUser } = useAuth();
  
  return (
    <header className="bg-white shadow-sm h-16 fixed top-0 right-0 left-64 z-10">
      <div className="flex items-center justify-between h-full px-6">
        <h2 className="text-lg font-medium text-gray-700">Dashboard</h2>
        
        <div className="flex items-center">
          <button className="p-2 rounded-full hover:bg-gray-100 mr-2" aria-label="Notifications">
            <RiNotification3Line className="text-gray-600 text-xl" />
          </button>
          
          <div className="flex items-center ml-4">
            <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center mr-2">
              <RiUser3Line className="text-primary-700" />
            </div>
            <span className="text-sm text-gray-700">
              {currentUser?.email?.split('@')[0] || 'User'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
