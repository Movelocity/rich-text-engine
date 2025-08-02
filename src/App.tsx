import React from 'react';
import { Editor } from './components/editor/Editor';
import { ThemeToggle } from './components/ui/ThemeToggle';
import { Toolbar } from './components/ui/Toolbar';
import { cn } from './utils/cn';

function App() {
  return (
    <div className={cn(
      'min-h-screen w-full',
      'bg-background text-foreground',
      'transition-theme'
    )}>
      {/* Toolbar */}
      <Toolbar />
      
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Main Editor */}
      <main className="relative">
        <Editor />
      </main>
      
      {/* Footer */}
      <footer className={cn(
        'fixed bottom-4 left-1/2 transform -translate-x-1/2',
        'text-xs text-muted-foreground',
        'bg-background/80 backdrop-blur-sm',
        'px-3 py-1 rounded-full border border-border'
      )}>
        富文本编辑器 - 使用 React + TypeScript + Tailwind CSS 构建
      </footer>
    </div>
  );
}

export default App;
