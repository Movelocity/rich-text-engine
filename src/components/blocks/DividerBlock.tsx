import React from 'react';
import { Block } from '@/types';
// import { ComponentBlock } from '@/components/common/ComponentBlock';

interface DividerBlockProps {
  block: Block;
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ block }) => {
  return (
    // <ComponentBlock 
    //   block={block} 
    //   isVisible={isVisible}
    //   ariaLabel="分割线块，按 Enter 创建新段落，按 Backspace 删除"
    // >
    <span className="border-0 h-px bg-border flex-1" />
    // </ComponentBlock>
  );
};
