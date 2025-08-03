import React, { useState } from 'react';
import { Block } from '@/types';
import { ComponentBlockWrapper } from '@/components/common/ComponentBlockWrapper';
import { cn } from '@/utils/cn';

interface CodeBlockProps {
  block: Block;
  isVisible: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ block, isVisible }) => {
  const [copied, setCopied] = useState(false);

  const language = block.props?.language || 'text';
  const code = block.content || '';

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <ComponentBlockWrapper 
      block={block} 
      isVisible={isVisible}
      className="py-4"
      ariaLabel="代码块，按 Enter 创建新段落，按 Backspace 删除"
    >
      <div className="flex-1">
        <div className="relative rounded-md bg-muted border">
          {/* 代码块头部 */}
          <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50 rounded-t-md">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-muted-foreground uppercase">
                {language}
              </span>
            </div>
            <button
              onClick={copyToClipboard}
              className={cn(
                "text-xs px-2 py-1 rounded text-muted-foreground hover:text-foreground transition-colors",
                "hover:bg-background"
              )}
              title="复制代码"
            >
              {copied ? '已复制' : '复制'}
            </button>
          </div>
          
          {/* 代码内容 */}
          <div className="p-4">
            {code ? (
              <pre className="text-sm font-mono whitespace-pre-wrap break-words text-foreground">
                <code>{code}</code>
              </pre>
            ) : (
              <div className="text-sm text-muted-foreground italic">
                在此输入代码...
              </div>
            )}
          </div>
        </div>
      </div>
    </ComponentBlockWrapper>
  );
};