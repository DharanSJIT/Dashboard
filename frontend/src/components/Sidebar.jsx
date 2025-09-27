import React from 'react';
import { NavLink } from 'react-router-dom';
import { RiDashboardLine, RiFileChartLine, RiSettings4Line, RiLogoutBoxLine } from 'react-icons/ri';
import { logoutUser } from '../services/firebase';

const Sidebar = () => {
  const handleLogout = async () => {
    try {
      await logoutUser();
      // Redirect handled by protected route
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="bg-white shadow-md h-full w-64 fixed left-0 top-0 z-10">
      <div className="p-6">
        <h1 className="text-xl font-semibold text-primary-700">E-Commerce Analytics</h1>
      </div>
      <nav className="mt-4">
        <NavLink 
          to="/" 
          className={({isActive}) => 
            `flex items-center py-3 px-6 ${isActive ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-700' : 'text-gray-600 hover:bg-gray-100'}`
          }
        >
          <RiDashboardLine className="mr-3 text-lg" />
          Dashboard
        </NavLink>
        <NavLink 
          to="/reports" 
          className={({isActive}) => 
            `flex items-center py-3 px-6 ${isActive ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-700' : 'text-gray-600 hover:bg-gray-100'}`
          }
        >
          <RiFileChartLine className="mr-3 text-lg" />
          Reports
        </NavLink>
        <NavLink 
          to="/settings" 
          className={({isActive}) => 
            `flex items-center py-3 px-6 ${isActive ? 'bg-primary-50 text-primary-700 border-r-4 border-primary-700' : 'text-gray-600 hover:bg-gray-100'}`
          }
        >
          <RiSettings4Line className="mr-3 text-lg" />
          Settings
        </NavLink>
      </nav>
      <div className="absolute bottom-0 w-full p-6">
        <button
          onClick={handleLogout}
          className="flex items-center text-gray-600 hover:text-primary-700 w-full"
        >
          <RiLogoutBoxLine className="mr-3 text-lg" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
