import React, { useState } from 'react';
import { Block } from '@/types';
import { cn, copyToClipboard } from '@/lib/utils';
import { useEditorStore } from '../editor/editorStore';

interface CodeBlockProps {
  block: Block;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ block }) => {
  const [copied, setCopied] = useState(false);

  const [language, setLanguage] = useState('plain-text');
  const [code, setCode] = useState('');

  const { updateBlockContent, updateBlock } = useEditorStore();

  const handleUpdateCode = (newCode: string) => {
    setCode(newCode);
    updateBlockContent(block.id, newCode);
  }

  const handleUpdateLanguage = (newLanguage: string) => {
    setLanguage(newLanguage);
    updateBlock(block.id, {
      props: { ...block.props, language: newLanguage }
    });
  }

  return (
    <div>
      <div className="relative rounded-md bg-muted border">
        {/* 代码块头部 */}
        <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/50 rounded-t-md">
          <div className="flex items-center space-x-2">
            {/* <span className="text-xs font-medium text-muted-foreground uppercase">
              {language}
            </span> */}
            <input
              type="text"
              value={language}
              onChange={(e) => handleUpdateLanguage(e.target.value)}
              className="px-2 text-xs font-medium bg-transparent text-muted-foreground outline-none"
            />
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              copyToClipboard(code);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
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
        <textarea
          id={`code-${block.id}`}
          value={code}
          onChange={(e) => handleUpdateCode(e.target.value)}
          className="w-full h-full pb-2 px-4 m-0 bg-transparent text-white caret-current border-none outline-none resize-none whitespace-pre-wrap break-words placeholder:text-muted-foreground selection:bg-primary/20"
        />
      </div>
    </div>
  );
};