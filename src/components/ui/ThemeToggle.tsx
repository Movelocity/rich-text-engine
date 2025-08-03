import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useEditorStore } from '@/components/editor/editorStore';
import { cn } from '@/utils/cn';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useEditorStore();
  
  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'fixed top-4 right-4 z-40',
        'w-10 h-10 rounded-full',
        'bg-background border border-border',
        'flex items-center justify-center',
        'transition-all duration-200',
        'hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary/20',
        'shadow-lg'
      )}
      aria-label={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5" />
      ) : (
        <Sun className="w-5 h-5" />
      )}
    </button>
  );
};
