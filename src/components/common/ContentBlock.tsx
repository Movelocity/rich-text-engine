import React, { ReactNode } from 'react';
import { Block } from '@/types';
// import { useEditorStore } from '@/store/editorStore';
import { cn } from '@/utils/cn';

interface ContentBlockProps {
  block: Block;
  isVisible: boolean;
  children: ReactNode;
  ariaLabel?: string;
}

/**
 * 非可编辑块的通用包装器
 * 为类型3的块（分割线、图片、代码块等）提供统一的焦点管理和键盘交互
 */
export const ContentBlock: React.FC<ContentBlockProps> = ({
  block, 
  isVisible, 
  children
}) => {
  if (!isVisible) return null;
  return (
    <div 
      className={cn(
        'relative group/block',
        'transition-all duration-200',
        'hover:bg-muted/10 rounded-md'
      )}
      data-block-id={block.id}
      data-block-type={block.type}
    >
      {children}
    </div>
  );
}