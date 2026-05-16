import React from 'react';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-6 rounded-full bg-red-100 p-6 text-red-600 dark:bg-red-900/20">
        <ShieldAlert className="h-16 w-16" />
      </div>
      <h1 className="mb-2 text-4xl font-bold text-slate-900 dark:text-white">Access Denied</h1>
      <p className="mb-8 text-lg text-slate-600 dark:text-slate-400">
        You don't have permission to view this page.
      </p>
      <Button onClick={() => navigate(-1)}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Go Back
      </Button>
    </div>
  );
};

export default UnauthorizedPage;
