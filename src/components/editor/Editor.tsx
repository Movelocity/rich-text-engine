import React, { useEffect } from 'react';
import { useEditorStore } from '@/components/editor/editorStore';
import { renderBlock } from './BlockEngine';
import { SlashMenu } from './SlashMenu';
import { Block } from '@/types';
import { isHeading, getHeadingLevel } from '@/utils/blockUtils';
import { cn } from '@/utils/cn';
import { ComponentBlock } from '@/components/common/ComponentBlock';
import { ContentBlock } from '@/components/common/ContentBlock';

export const BlockWrapper = ({ block, isVisible }: { block: Block, isVisible: boolean }) => {
  // console.log("[BlockWrapper]", block, isVisible);
  if(block.variant === 'component') {
    return <ComponentBlock block={block} isVisible={isVisible} children={renderBlock(block)} />;
  } else {
    return <ContentBlock block={block} isVisible={isVisible} children={renderBlock(block)} />;
  }
};

export const Editor: React.FC = () => {
  const { blocks, theme } = useEditorStore();

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Determine visibility based on folding
  const getBlockVisibility = () => {
    const visibility: boolean[] = new Array(blocks.length).fill(true);
    
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      
      // If this is a folded heading, hide subsequent blocks until next same/higher level heading
      if (isHeading(block.type) && block.props?.folded) {
        const currentLevel = getHeadingLevel(block.type);
        
        for (let j = i + 1; j < blocks.length; j++) {
          const nextBlock = blocks[j];
          
          // Stop hiding when we reach a heading of same or higher level
          if (isHeading(nextBlock.type)) {
            const nextLevel = getHeadingLevel(nextBlock.type);
            if (nextLevel <= currentLevel) {
              break;
            }
          }
          
          visibility[j] = false;
        }
      }
    }
    
    return visibility;
  };

  const blockVisibility = getBlockVisibility();

  // Handle global keyboard navigation
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const { isSlashMenuOpen, focusedBlockId, setFocusedBlock } = useEditorStore.getState();
      
      // Don't handle arrow keys if slash menu is open
      if (isSlashMenuOpen) return;
      
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        const currentIndex = blocks.findIndex(b => b.id === focusedBlockId);
        const visibleBlocks = blocks.filter((_, index) => blockVisibility[index]);
        const visibleIndex = visibleBlocks.findIndex(b => b.id === focusedBlockId);
        
        if (visibleIndex !== -1) {
          let newIndex: number;
          if (e.key === 'ArrowUp') {
            newIndex = Math.max(0, visibleIndex - 1);
          } else {
            newIndex = Math.min(visibleBlocks.length - 1, visibleIndex + 1);
          }
          
          if (newIndex !== visibleIndex) {
            e.preventDefault();
            setFocusedBlock(visibleBlocks[newIndex].id);
            console.log('跳转内容块', visibleBlocks[newIndex])
          }
        }
      }
    };
    
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, [blocks, blockVisibility]);

  const handleEditorClick = (e: React.MouseEvent) => {
    // Focus the last block if clicking in empty space below content
    const target = e.target as HTMLElement;
    if (target.closest('[data-block-id]') || target.closest('.slash-menu')) {
      return;
    }
    
    // If clicking in empty space, focus last visible block
    const lastVisibleIndex = blockVisibility.lastIndexOf(true);
    if (lastVisibleIndex !== -1 && lastVisibleIndex < 10) { // 超过10个块以后不再自动定位到底部，防止点击容器边框触发跳转
      const lastBlock = blocks[lastVisibleIndex];
      console.log("激活最后一个内容块", lastBlock)
      useEditorStore.getState().setFocusedBlock(lastBlock.id);
    }
  };

  return (
    <div 
      className={cn(
        'relative w-full max-w-4xl mx-auto',
        'px-4 sm:px-6 lg:px-8 py-16',
        'min-h-screen'
      )}
      onClick={handleEditorClick}
    >
      <div className="">
        {blocks.map((block, index) => (
          <BlockWrapper
            key={block.id}
            block={block}
            isVisible={blockVisibility[index]}
          />
        ))}
      </div>
      
      <SlashMenu />
    </div>
  );
};
