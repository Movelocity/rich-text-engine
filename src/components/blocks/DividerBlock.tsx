import React from 'react';
import { Block } from '@/types';

interface DividerBlockProps {
  block: Block;
}

export const DividerBlock: React.FC<DividerBlockProps> = ({ block }) => {
  return (
    <div className="border-0 h-px bg-border w-full" />
  );
};
