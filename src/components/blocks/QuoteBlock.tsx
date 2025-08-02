import React, { KeyboardEvent } from 'react';
import { Block } from '@/types';
import { useEditorStore } from '@/store/editorStore';
import { Editable } from '@/components/editor/Editable';
import { cn } from '@/utils/cn';

interface QuoteBlockProps {
  block: Block;
  isVisible: boolean;
}

export const QuoteBlock: React.FC<QuoteBlockProps> = ({ block, isVisible }) => {
  const {
    updateBlockContent,
    handleEnter,
    handleBackspace,
    handleTab,
    showSlashMenu,
    hideSlashMenu,
  } = useEditorStore();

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

  if (!isVisible) return null;

  return (
    <div 
      className="my-4"
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
    >
      <div className="border-l-4 border-primary pl-4">
        <Editable
          blockId={block.id}
          content={block.content}
          placeholder="输入引用内容..."
          className="text-base leading-relaxed italic text-muted-foreground"
          onContentChange={handleContentChange}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};
