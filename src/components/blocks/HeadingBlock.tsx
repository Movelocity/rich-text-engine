import React, { KeyboardEvent } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { Block } from '@/types';
import { useEditorStore } from '@/store/editorStore';
import { Editable } from '@/components/editor/Editable';
import { cn } from '@/utils/cn';
import { getHeadingLevel } from '@/utils/blockUtils';

interface HeadingBlockProps {
  block: Block;
  isVisible: boolean;
}

export const HeadingBlock: React.FC<HeadingBlockProps> = ({ block, isVisible }) => {
  const {
    updateBlockContent,
    handleEnter,
    handleBackspace,
    handleTab,
    toggleFold,
    showSlashMenu,
    hideSlashMenu,
  } = useEditorStore();

  const level = getHeadingLevel(block.type);
  const isFolded = block.props?.folded || false;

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

  const handleFoldToggle = () => {
    toggleFold(block.id);
  };

  const getHeadingClass = () => {
    const base = 'font-bold leading-tight';
    switch (level) {
      case 1: return `${base} text-4xl mt-8 mb-4`;
      case 2: return `${base} text-3xl mt-6 mb-3`;
      case 3: return `${base} text-2xl mt-5 mb-2`;
      case 4: return `${base} text-xl mt-4 mb-1`;
      case 5: return `${base} text-lg mt-4 mb-1`;
      case 6: return `${base} text-base mt-4 mb-1`;
      default: return base;
    }
  };

  if (!isVisible) return null;

  return (
    <div className="group relative">
      <button
        onClick={handleFoldToggle}
        className={cn(
          'absolute -left-6 top-2 w-5 h-5 flex items-center justify-center rounded',
          'text-muted-foreground hover:text-foreground hover:bg-muted',
          'transition-all duration-200 opacity-0 group-hover:opacity-100',
          'focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary/20'
        )}
        style={{ marginTop: getHeadingLevel(block.type) <= 2 ? '0.25rem' : '0.125rem' }}
        aria-label={isFolded ? '展开' : '折叠'}
      >
        {isFolded ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </button>
      
      <Editable
        blockId={block.id}
        content={block.content}
        placeholder={`标题 ${level}`}
        className={getHeadingClass()}
        onContentChange={handleContentChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
