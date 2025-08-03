import React from 'react';
import { Block } from '@/types';
import { cn } from '@/utils/cn';

interface DividerBlockProps {
  block: Block;
  isVisible: boolean;
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ block, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div 
      className="py-6"
      style={{
        paddingLeft: block.indent * 24 // 24px = pl-6
      }}
    >
      <hr className="border-0 h-px bg-border" />
    </div>
  );
};
