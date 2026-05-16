import React from 'react';
import { Search, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-6 rounded-full bg-slate-100 p-6 text-slate-600 dark:bg-slate-800">
        <Search className="h-16 w-16" />
      </div>
      <h1 className="mb-2 text-4xl font-bold text-slate-900 dark:text-white">Page Not Found</h1>
      <p className="mb-8 text-lg text-slate-600 dark:text-slate-400">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Button onClick={() => navigate('/dashboard')}>
        <Home className="mr-2 h-4 w-4" />
        Back to Dashboard
      </Button>
    </div>
  );
};

export default NotFoundPage;
