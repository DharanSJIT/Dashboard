import React from 'react';
import RevenueWidget from '../components/RevenueWidget';
import TopProductsWidget from '../components/TopProductsWidget';
import ActiveUsersWidget from '../components/ActiveUsersWidget';
import CartAbandonmentWidget from '../components/CartAbandonmentWidget';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="flex-1 p-6 mt-16 overflow-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full auto-rows-fr">
            <div className="h-[400px] md:h-auto">
              <RevenueWidget />
            </div>
            <div className="h-[400px] md:h-auto">
              <TopProductsWidget />
            </div>
            <div className="h-[400px] md:h-auto">
              <ActiveUsersWidget />
            </div>
            <div className="h-[400px] md:h-auto">
              <CartAbandonmentWidget />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
