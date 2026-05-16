import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Shield, Menu, X, Kanban } from 'lucide-react';
import { cn } from '../ui/Button';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Leads', icon: Users, path: '/leads' },
    { name: 'Pipeline', icon: Kanban, path: '/pipeline' },
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-xl shadow-primary-500/30 lg:hidden transition-all active:scale-95 hover:bg-primary-700"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Sidebar Content */}
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-screen w-64 border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-16 items-center px-6 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-600 text-white shadow-sm">
              <Shield className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">GigFlow</span>
          </div>
        </div>

        <nav className="space-y-1 p-4">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200",
                isActive 
                  ? "bg-primary-600 text-white shadow-md shadow-primary-500/20" 
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              )}
              onClick={() => setIsOpen(false)}
            >
              <item.icon className={cn("h-5 w-5", isOpen ? "animate-in slide-in-from-left-2" : "")} />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="rounded-lg bg-white p-3 border border-slate-200 shadow-sm">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Environment</p>
            <p className="text-sm font-semibold text-slate-900">Production Ready</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
