import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, User as UserIcon } from 'lucide-react';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-8">
      <div>
        <h1 className="text-xl font-bold text-slate-900">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden items-center gap-3 sm:flex">
          <div className="flex flex-col items-end">
            <span className="text-sm font-semibold text-slate-900">{user?.name}</span>
            <Badge variant="info" className="capitalize text-[10px] leading-none py-1">
              {user?.role}
            </Badge>
          </div>
          <div className="h-10 w-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
            <UserIcon className="h-5 w-5" />
          </div>
        </div>

        <div className="h-8 w-[1px] bg-slate-200 hidden sm:block" />

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={logout}
          className="text-slate-500 hover:text-red-600 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4 sm:mr-2" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
};

export default Header;
