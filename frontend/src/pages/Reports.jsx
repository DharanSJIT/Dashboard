import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

const Reports = () => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64">
        <Header />
        <main className="flex-1 p-6 mt-16">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h1 className="text-xl font-semibold text-gray-800 mb-6">Reports</h1>
            <p className="text-gray-600">This is a placeholder for the Reports page. In a real application, this would contain detailed reports and analytics.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reports;
