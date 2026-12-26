import React from 'react';
import { twMerge } from 'tailwind-merge';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'bordered' | 'dark';
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  className = '',
  ...props
}) => {
  const variants = {
    default: 'bg-surface border border-line/80 shadow-subtle',
    elevated: 'bg-surface border border-divider shadow-card hover:shadow-cardHover transition-shadow duration-200',
    bordered: 'bg-surface border-2 border-line',
    dark: 'theme-dark bg-slate-900 border border-slate-800 text-white shadow-xl',
  };

  return (
    <div className={twMerge('rounded-2xl p-6', variants[variant], className)} {...props}>
      {children}
    </div>
  );
};
