import React, { KeyboardEvent } from 'react';
import { Block } from '@/types';
import { useEditorStore } from '@/store/editorStore';
import { Editable } from '@/components/editor/Editable';
import { cn } from '@/utils/cn';

interface ParagraphBlockProps {
  block: Block;
  isVisible: boolean;
}

export const ParagraphBlock: React.FC<ParagraphBlockProps> = ({ block, isVisible }) => {
  const {
    updateBlockContent,
    handleEnter,
    handleBackspace,
    handleTab,
    convertBlockType,
    showSlashMenu,
    hideSlashMenu,
  } = useEditorStore();

  const handleContentChange = (content: string) => {
    updateBlockContent(block.id, content);
    
    // Check for shortcut conversions
    const text = content.trim();
    
    if (text.match(/^#{1,6}\s/)) {
      const level = text.match(/^(#{1,6})/)?.[1].length || 1;
      const headingType = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      const newContent = text.replace(/^#{1,6}\s/, '');
      
      convertBlockType(block.id, headingType);
      updateBlockContent(block.id, newContent);
    } else if (text.match(/^#{1,6}$/)) {
      // Handle case where user just types "###" without content yet
      const level = text.length;
      const headingType = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
      
      convertBlockType(block.id, headingType);
      updateBlockContent(block.id, '');
    } else if (text === '-' || text === '*') {
      convertBlockType(block.id, 'ul-item');
      updateBlockContent(block.id, '');
    } else if (text.match(/^\d+\.$/)) {
      convertBlockType(block.id, 'ol-item');
      updateBlockContent(block.id, '');
    } else if (text === '[]' || text === '[ ]') {
      convertBlockType(block.id, 'todo');
      updateBlockContent(block.id, '');
    } else if (text === '>') {
      convertBlockType(block.id, 'quote');
      updateBlockContent(block.id, '');
    }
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
    } else if (e.key === ' ') {
      // Check for heading shortcuts when space is pressed
      const text = block.content.trim();
      if (text.match(/^#{1,6}$/)) {
        e.preventDefault();
        const level = text.length;
        const headingType = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
        
        convertBlockType(block.id, headingType);
        updateBlockContent(block.id, '');
        return;
      }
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
      className="my-2"
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
    >
      <Editable
        blockId={block.id}
        content={block.content}
        placeholder="输入正文内容，或者输入 / 打开菜单"
        className="text-base leading-relaxed"
        onContentChange={handleContentChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};
