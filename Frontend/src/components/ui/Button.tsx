import React from 'react';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-xl transition-[transform,box-shadow] duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-surface disabled:bg-muted disabled:text-secondary disabled:border-line disabled:shadow-none disabled:cursor-not-allowed disabled:active:scale-100 select-none active:scale-[0.98]';

  const variants = {
    primary:
      'bg-action text-action-foreground hover:bg-action-hover focus:ring-focus border border-transparent shadow-sm',
    accent:
      'bg-electric-500 text-charcoal-950 font-semibold hover:bg-electric-400 focus:ring-electric-500 border border-transparent shadow-limeGlow hover:shadow-subtle',
    secondary:
      'bg-muted text-heading hover:bg-subtle focus:ring-control border border-line',
    outline:
      'bg-transparent text-body hover:bg-canvas border border-control focus:ring-control-hover',
    ghost:
      'bg-transparent text-secondary hover:bg-muted hover:text-heading focus:ring-line',
    danger:
      'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-500 border border-transparent',
  };

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 h-8',
    md: 'text-sm px-4 py-2.5 gap-2 h-10',
    lg: 'text-base px-6 py-3 gap-2.5 h-12',
  };

  return (
    <button
      className={twMerge(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
      {!isLoading && leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
};
