import React, { KeyboardEvent, useRef, useEffect } from 'react';
import { Block } from '@/types';
import { useEditorStore } from '@/store/editorStore';
import { cn } from '@/utils/cn';

interface DividerBlockProps {
  block: Block;
  isVisible: boolean;
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ block, isVisible }) => {
  const editableRef = useRef<HTMLDivElement>(null);
  const {
    handleEnter,
    handleBackspace,
    setFocusedBlock,
    focusedBlockId,
    stateCount
  } = useEditorStore();

  const isFocused = focusedBlockId === block.id;

  // Focus management - 参考 Editable 组件的实现
  useEffect(() => {
    if (isFocused && editableRef.current) {
      const el = editableRef.current;
      if (document.activeElement !== el) {
        el.focus();
        
        // Place cursor at end (即使是空的可编辑区域也设置光标位置)
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(el);
        range.collapse(false);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
  }, [isFocused, stateCount]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleEnter(block.id);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      // For divider, always treat as "cursor at start" to delete the block
      handleBackspace(block.id, true);
    }
  };

  const handleFocus = () => {
    setFocusedBlock(block.id);
  };

  if (!isVisible) return null;

  return (
    <div 
      className="py-6 flex items-center group"
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
    >
      {/** fake hr */}
      <span className="border-0 h-px bg-border flex-1" />
      {/** editable input to delete block */}
      <div 
        ref={editableRef}
        contentEditable
        suppressContentEditableWarning
        className={cn(
          "w-0 h-4 outline-none opacity-0 cursor-default",
          isFocused && "opacity-100"
        )}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        role="textbox"
        aria-label="分割线块，按 Enter 创建新段落，按 Backspace 删除"
      />
    </div>
  );
};
