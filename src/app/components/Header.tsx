import { Moon, Sun, ChevronLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Link, useLocation, useNavigate } from "react-router-dom";

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
  transparent?: boolean;
}

export function Header({ title, showBackButton = false, transparent = false }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header
      className={`sticky top-0 z-40 ${
        transparent
          ? 'bg-transparent'
          : 'bg-white/80 dark:bg-neutral-900/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-14 px-4 lg:px-8">
        <div className="flex items-center gap-3">
          {showBackButton && (
            <button
              onClick={() => navigate(-1)}
              className="text-neutral-900 dark:text-white"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {title && (
            <h1 className="text-xl lg:text-2xl text-neutral-900 dark:text-white">
              {title}
            </h1>
          )}
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
        >
          {theme === 'dark' ? (
            <Sun size={20} className="text-neutral-900 dark:text-white" />
          ) : (
            <Moon size={20} className="text-neutral-900 dark:text-white" />
          )}
        </button>
      </div>
    </header>
  );
}