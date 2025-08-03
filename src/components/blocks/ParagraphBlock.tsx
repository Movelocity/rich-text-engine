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
    isSlashMenuOpen,
    updateBlockContent,
    handleEnter,
    handleBackspace,
    handleTab,
    convertBlockType,
    showSlashMenu,
    hideSlashMenu,
    setSlashMenuFilter
  } = useEditorStore();

  const handleContentChange = (content: string) => {
    updateBlockContent(block.id, content);
    console.log(`p [${content}]`);
    if (content.startsWith('/') && !content.includes(' ')) {
      setSlashMenuFilter(content.slice(1));
      console.log("update", content.slice(1))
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

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      !isSlashMenuOpen && handleEnter(block.id);
    } else if (e.key === 'Backspace') {
      const selection = window.getSelection();
      const range = selection?.getRangeAt(0);
      const isAtStart = range?.startOffset === 0 || block.content === '<br>';
      // console.log("Backspace", block.id, isAtStart)
      handleBackspace(block.id, isAtStart || false);
    } else if (e.key === 'Tab') {
      handleTab(block.id, e.shiftKey);
    } else if (e.key === ' ') {
      // Check for shortcut conversions when space is pressed
      const text = block.content
      
      if (text.startsWith('#')) {
        const selection = window.getSelection();
        if (selection?.rangeCount) {
          const range = selection.getRangeAt(0);
          const sharpContent = text.slice(0, range.startOffset)
          const restContent = text.slice(range.startOffset)
          const sharpCount = sharpContent.split('#').length - 1;
          if (sharpCount > 0 && sharpCount <= 6) {
            e.preventDefault();
            const headingType = `h${sharpCount}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
            convertBlockType(block.id, headingType);
            updateBlockContent(block.id, restContent);
            return;
          }
        }
      } else if (text === '-' || text === '*') { // 段落转化为列表
        e.preventDefault();
        convertBlockType(block.id, 'ul-item');
        updateBlockContent(block.id, '');
        return;
      } else if (text.match(/^\d+\.$/)) { // 段落转化为有序列表
        e.preventDefault();
        convertBlockType(block.id, 'ol-item');
        updateBlockContent(block.id, '');
        return;
      } else if (text === '[]' || text === '[ ]') { // 段落转化为待办事项
        e.preventDefault();
        convertBlockType(block.id, 'todo');
        updateBlockContent(block.id, '');
        return;
      } else if (text === '>') { // 段落转化为引用
        e.preventDefault();
        convertBlockType(block.id, 'quote');
        updateBlockContent(block.id, '');
        return;
      }
    } 
    // else if (e.key === '/') {
    //   setTimeout(() => {
    //     const selection = window.getSelection();
    //     if (selection?.rangeCount) {
    //       const range = selection.getRangeAt(0);
    //       const rect = range.getBoundingClientRect();
    //       showSlashMenu(block.id, { x: rect.left, y: rect.bottom + 8 });
    //     }
    //   }, 0);
    // } else {
    //   hideSlashMenu();
    // }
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
