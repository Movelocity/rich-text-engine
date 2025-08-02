import React from 'react';
import { Block } from '@/types';
import { HeadingBlock } from '@/components/blocks/HeadingBlock';
import { ParagraphBlock } from '@/components/blocks/ParagraphBlock';
import { ListBlock } from '@/components/blocks/ListBlock';
import { QuoteBlock } from '@/components/blocks/QuoteBlock';
import { TodoBlock } from '@/components/blocks/TodoBlock';
import { DividerBlock } from '@/components/blocks/DividerBlock';
import { cn } from '@/utils/cn';

interface BlockWrapperProps {
  block: Block;
  isVisible: boolean;
}

export const BlockWrapper: React.FC<BlockWrapperProps> = ({ block, isVisible }) => {
  const renderBlock = () => {
    switch (block.type) {
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        return <HeadingBlock block={block} isVisible={isVisible} />;
      
      case 'p':
        return <ParagraphBlock block={block} isVisible={isVisible} />;
      
      case 'ol-item':
      case 'ul-item':
        return <ListBlock block={block} isVisible={isVisible} />;
      
      case 'quote':
        return <QuoteBlock block={block} isVisible={isVisible} />;
      
      case 'todo':
        return <TodoBlock block={block} isVisible={isVisible} />;
      
      case 'divider':
        return <DividerBlock block={block} isVisible={isVisible} />;
      
      default:
        return <ParagraphBlock block={block} isVisible={isVisible} />;
    }
  };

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
      {renderBlock()}
    </div>
  );
};
