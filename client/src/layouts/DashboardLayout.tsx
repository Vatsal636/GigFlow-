import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';
import Header from '../components/dashboard/Header';

const DashboardLayout: React.FC = () => {
  const location = useLocation();
  
  // Simple breadcrumb logic
  const getPageTitle = () => {
    const path = location.pathname.split('/')[1];
    switch (path) {
      case 'dashboard': return 'Dashboard Overview';
      case 'leads': return 'Leads Management';
      case 'pipeline': return 'Sales Pipeline';
      default: return 'GigFlow';
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Header title={getPageTitle()} />
        
        <main className="flex-1 p-4 sm:p-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>

        <footer className="py-6 px-8 border-t border-slate-200 text-center text-sm text-slate-400">
          &copy; {new Date().getFullYear()} GigFlow – Advanced Leads Dashboard
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
