import React, { KeyboardEvent, useRef, useEffect, ReactNode } from 'react';
import { Block } from '@/types';
import { useEditorStore } from '@/components/editor/editorStore';
import { cn } from '@/utils/cn';

interface ComponentBlockWrapperProps {
  block: Block;
  isVisible: boolean;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * 非可编辑块的通用包装器
 * 为类型3的块（分割线、图片、代码块等）提供统一的焦点管理和键盘交互
 */
export const ComponentBlock: React.FC<ComponentBlockWrapperProps> = ({ 
  block, 
  isVisible, 
  children, 
  className = '',
  // ariaLabel = '块，按 Enter 创建新段落，按 Backspace 删除'
}) => {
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
      // For non-editable blocks, always treat as "cursor at start" to delete the block
      handleBackspace(block.id, true);
    }
  };

  const handleFocus = () => {
    setFocusedBlock(block.id);
  };

  if (!isVisible) return null;

  return (
    <div 
      className={cn("py-4 flex items-center group", className)}
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
      data-block-id={block.id}
      data-block-type={block.type}
    >
      <div className="flex-1">
        {children}
      </div>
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
        // aria-label={ariaLabel}
      />
    </div>
  );
};