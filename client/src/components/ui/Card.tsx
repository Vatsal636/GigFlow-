import React from 'react';
import { cn } from './Button';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  headerAction?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  title, 
  description, 
  footer,
  headerAction 
}) => {
  return (
    <div className={cn(
      'bg-white border border-slate-200 rounded-xl shadow-soft overflow-hidden transition-all duration-300',
      className
    )}>
      {(title || description || headerAction) && (
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-start">
          <div>
            {title && <h3 className="text-lg font-bold text-slate-900">{title}</h3>}
            {description && <p className="text-sm text-slate-500 mt-1">{description}</p>}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
