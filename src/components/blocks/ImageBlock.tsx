import React, { useState } from 'react';
import { Block } from '@/types';
import { ComponentBlockWrapper } from '@/components/common/ComponentBlockWrapper';
import { cn } from '@/utils/cn';

interface ImageBlockProps {
  block: Block;
  isVisible: boolean;
}

export const ImageBlock: React.FC<ImageBlockProps> = ({ block, isVisible }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const src = block.props?.src || '';
  const alt = block.props?.alt || '';

  const handleImageLoad = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleImageError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <ComponentBlockWrapper 
      block={block} 
      isVisible={isVisible}
      className="py-4"
      ariaLabel="图片块，按 Enter 创建新段落，按 Backspace 删除"
    >
      <div className="flex-1 flex flex-col space-y-2">
        {/* 图片容器 */}
        <div className="relative rounded-md overflow-hidden bg-muted">
          {isLoading && (
            <div className="h-48 flex items-center justify-center bg-muted animate-pulse">
              <div className="text-muted-foreground text-sm">加载中...</div>
            </div>
          )}
          
          {hasError && (
            <div className="h-48 flex flex-col items-center justify-center bg-muted border-2 border-dashed border-border">
              <div className="text-muted-foreground text-sm mb-2">图片加载失败</div>
              <div className="text-xs text-muted-foreground px-4 text-center break-all">
                {src}
              </div>
            </div>
          )}
          
          {src && (
            <img
              src={src}
              alt={alt}
              className={cn(
                "max-w-full h-auto rounded-md",
                isLoading && "hidden",
                hasError && "hidden"
              )}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          )}
          
          {!src && (
            <div className="h-48 flex flex-col items-center justify-center bg-muted border-2 border-dashed border-border">
              <div className="text-muted-foreground text-sm mb-2">点击上传图片</div>
              <div className="text-xs text-muted-foreground">
                支持拖拽或粘贴图片
              </div>
            </div>
          )}
        </div>
        
        {/* 图片描述 */}
        {alt && (
          <div className="text-sm text-muted-foreground text-center px-2">
            {alt}
          </div>
        )}
      </div>
    </ComponentBlockWrapper>
  );
};