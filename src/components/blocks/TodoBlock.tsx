import React, { KeyboardEvent } from 'react';
import { Check } from 'lucide-react';
import { Block } from '@/types';
import { useEditorStore } from '@/store/editorStore';
import { Editable } from '@/components/editor/Editable';
import { cn } from '@/utils/cn';

interface TodoBlockProps {
  block: Block;
  isVisible: boolean;
}

export const TodoBlock: React.FC<TodoBlockProps> = ({ block, isVisible }) => {
  const {
    updateBlockContent,
    handleEnter,
    handleBackspace,
    handleTab,
    toggleTodo,
    showSlashMenu,
    hideSlashMenu,
  } = useEditorStore();

  const isChecked = block.props?.checked || false;

  const handleContentChange = (content: string) => {
    updateBlockContent(block.id, content);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      handleEnter(block.id);
    } else if (e.key === 'Backspace') {
      const selection = window.getSelection();
      const range = selection?.getRangeAt(0);
      const isAtStart = range?.startOffset === 0;
      handleBackspace(block.id, isAtStart || false);
    } else if (e.key === 'Tab') {
      handleTab(block.id, e.shiftKey);
    } else if (e.key === '/') {
      setTimeout(() => {
        const selection = window.getSelection();
        if (selection?.rangeCount) {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          showSlashMenu(block.id, { x: rect.left, y: rect.bottom + 8 });
        }
      }, 0);
    } else {
      hideSlashMenu();
    }
  };

  const handleToggle = () => {
    toggleTodo(block.id);
  };

  if (!isVisible) return null;

  return (
    <div 
      className="flex items-start gap-3 my-1"
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
    >
      <button
        onClick={handleToggle}
        className={cn(
          'flex-shrink-0 mt-1.5 w-4 h-4 rounded border-2 flex items-center justify-center',
          'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20',
          isChecked
            ? 'bg-primary border-primary text-white'
            : 'border-muted-foreground hover:border-primary'
        )}
        aria-label={isChecked ? '标记为未完成' : '标记为已完成'}
      >
        {isChecked && <Check className="w-3 h-3" />}
      </button>
      
      <div className="flex-1 min-w-0">
        <Editable
          blockId={block.id}
          content={block.content}
          placeholder="输入任务内容..."
          className={cn(
            'text-base leading-relaxed',
            isChecked && 'text-muted-foreground line-through'
          )}
          onContentChange={handleContentChange}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};
