import React from 'react';
import { Block } from '@/types';
import { ComponentBlockWrapper } from '../common/ComponentBlockWrapper';

interface DividerBlockProps {
  block: Block;
  isVisible: boolean;
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ block, isVisible }) => {
  return (
    <ComponentBlockWrapper 
      block={block} 
      isVisible={isVisible}
      ariaLabel="分割线块，按 Enter 创建新段落，按 Backspace 删除"
    >
      {/** fake hr */}
      <span className="border-0 h-px bg-border flex-1" />
    </ComponentBlockWrapper>
  );
};
