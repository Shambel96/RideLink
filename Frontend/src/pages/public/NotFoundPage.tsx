import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ThemeToggle } from '../../components/ui/ThemeToggle';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 text-center">
      <ThemeToggle className="absolute top-4 right-4 sm:top-6 sm:right-6" />
      <div className="max-w-md space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-muted border border-line text-body flex items-center justify-center mx-auto shadow-subtle">
          <Compass className="w-8 h-8 stroke-[1.8]" />
        </div>
        <h1 className="text-3xl font-black text-heading tracking-tight">404</h1>
        <h2 className="text-lg font-bold text-heading">Page Not Found</h2>
        <p className="text-sm text-secondary">
          The route you are looking for does not exist or may have been relocated.
        </p>
        <div className="pt-4 flex items-center justify-center">
          <Link to="/">
            <Button variant="primary" size="md" leftIcon={<Home className="w-4 h-4" />}>
              Return to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
