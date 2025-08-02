import React, { KeyboardEvent } from 'react';
import { Block } from '@/types';
import { useEditorStore } from '@/store/editorStore';
import { Editable } from '@/components/editor/Editable';
import { calculateOrderedListNumbers } from '@/utils/blockUtils';
import { cn } from '@/utils/cn';

interface ListBlockProps {
  block: Block;
  isVisible: boolean;
}

export const ListBlock: React.FC<ListBlockProps> = ({ block, isVisible }) => {
  const {
    blocks,
    updateBlockContent,
    handleEnter,
    handleBackspace,
    handleTab,
    convertBlockType,
    showSlashMenu,
    hideSlashMenu,
  } = useEditorStore();

  const isOrdered = block.type === 'ol-item';
  
  // Calculate proper hierarchical numbering
  const orderedNumbers = isOrdered ? calculateOrderedListNumbers(blocks) : {};
  const displayNumber = orderedNumbers[block.id] || '1';

  const handleContentChange = (content: string) => {
    updateBlockContent(block.id, content);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      // If content is empty, convert to paragraph instead of creating new list item
      if (!block.content.trim()) {
        convertBlockType(block.id, 'p');
        return;
      }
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

  if (!isVisible) return null;

  return (
    <div 
      className="flex items-start gap-3 my-1"
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
    >
      <div className="flex-shrink-0 mt-1.5 w-6 flex justify-center">
        {isOrdered ? (
          <span className="text-muted-foreground text-sm font-medium">
            {displayNumber}.
          </span>
        ) : (
          <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full" />
        )}
      </div>
      
      <div className="flex-1 min-w-0">
        <Editable
          blockId={block.id}
          content={block.content}
          placeholder={isOrdered ? '输入列表项...' : '输入列表项...'}
          className="text-base leading-relaxed"
          onContentChange={handleContentChange}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};
