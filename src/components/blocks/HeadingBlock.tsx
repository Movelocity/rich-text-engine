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
    convertBlockType,
  } = useEditorStore();

  const level = getHeadingLevel(block.type);
  const isFolded = block.props?.folded || false;

  const handleContentChange = (content: string) => {
    updateBlockContent(block.id, content);
    console.log(`h [${content}]`);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      handleEnter(block.id);
    } else if (e.key === 'Backspace') {
      const selection = window.getSelection();
      const range = selection?.getRangeAt(0);
      const isAtStart = range?.startOffset === 0 || block.content === '<br>';
      handleBackspace(block.id, isAtStart || false);
    } else if (e.key === 'Tab') {
      handleTab(block.id, e.shiftKey);
    } else if (e.key === ' ') {
      // Check for heading level conversion when space is pressed
      const text = block.content
      if (text.startsWith('#')) {
        const selection = window.getSelection();
        if (selection?.rangeCount) {
          const range = selection.getRangeAt(0);
          const sharpContent = text.slice(0, range.startOffset)
          const restContent = text.slice(range.startOffset)
          const sharpCount = sharpContent.split('#').length - 1;
          if (sharpCount > 0 && sharpCount <= 6 && sharpCount !== level) {
            e.preventDefault();
            const headingType = `h${sharpCount}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
            convertBlockType(block.id, headingType);
            updateBlockContent(block.id, restContent);
            return;
          }
        }
      }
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
