import { Moon, Sun } from 'lucide-react';
import { useThemeStore } from '../../stores/themeStore';

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, toggleTheme } = useThemeStore();
  const label = theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center justify-center p-2.5 rounded-xl text-secondary hover:text-heading hover:bg-muted border border-line transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${className}`}
      aria-label={label}
      title={label}
    >
      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
