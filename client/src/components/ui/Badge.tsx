import React from 'react';
import { cn } from './Button';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'hot' | 'warm' | 'cold';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className }) => {
  const variants = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    error: 'bg-red-50 text-red-700 border-red-100',
    info: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    neutral: 'bg-slate-50 text-slate-700 border-slate-100',
    hot: 'bg-orange-50 text-orange-700 border-orange-200 shadow-sm',
    warm: 'bg-amber-50 text-amber-800 border-amber-200',
    cold: 'bg-slate-100 text-slate-500 border-slate-200',
  };

  return (
    <span className={cn(
      'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold border',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};

export default Badge;
