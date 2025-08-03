import React, { useRef, useEffect, KeyboardEvent, useCallback } from 'react';
import { useEditorStore } from '@/components/editor/editorStore';
import { cn } from '@/utils/cn';

interface EditableProps {
  blockId: string;
  content: string;
  placeholder?: string;
  className?: string;
  onContentChange: (content: string) => void;
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void;
}

/** HTML Content Editable */
export const Editable: React.FC<EditableProps> = ({
  blockId,
  content,
  placeholder = '输入内容...',
  className,
  onContentChange,
  onKeyDown,
}) => {
  const editableRef = useRef<HTMLDivElement>(null);
  const { stateCount, focusedBlockId, setFocusedBlock } = useEditorStore();
  const isFocused = focusedBlockId === blockId;

  // Focus management
  useEffect(() => {
    if (isFocused && editableRef.current) {
      const el = editableRef.current;
      if (document.activeElement !== el) {
        el.focus();
        
        // Place cursor at end
        const range = document.createRange();
        const selection = window.getSelection();
        range.selectNodeContents(el);
        range.collapse(false);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
  }, [isFocused, stateCount]);

  // Update content when prop changes
  useEffect(() => {
    if (editableRef.current && editableRef.current.innerHTML !== content) {
      editableRef.current.innerHTML = content;
    }
  }, [content]);

  const handleInput = useCallback(() => {
    if (editableRef.current) {
      const newContent = editableRef.current.innerHTML;
      onContentChange(newContent);
    }
  }, [onContentChange]);

  const handleFocus = useCallback(() => {
    setFocusedBlock(blockId);
  }, [blockId, setFocusedBlock]);

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
    // Handle special cases
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onKeyDown?.(e);
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      onKeyDown?.(e);
      return;
    }

    if (e.key === 'Backspace') {
      const selection = window.getSelection();
      const range = selection?.getRangeAt(0);
      const isAtStart = range?.startOffset === 0 && range?.endOffset === 0;
      
      if (isAtStart && editableRef.current) {
        const textContent = editableRef.current.textContent || '';
        if (textContent.length === 0) {
          e.preventDefault();
          onKeyDown?.(e);
          return;
        }
      }
    }

    onKeyDown?.(e);
  }, [onKeyDown]);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    console.log("paste", text)
    // Insert plain text only
    const selection = window.getSelection();
    if (selection?.rangeCount) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(document.createTextNode(text));
      range.collapse(false);
      selection.removeAllRanges();
      selection.addRange(range);
      
      handleInput();
    }
  }, [handleInput]);

  return (
    <div
      ref={editableRef}
      contentEditable
      suppressContentEditableWarning
      className={cn(
        'outline-none min-h-[1.5em] whitespace-pre-wrap break-words',
        'empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground empty:before:pointer-events-none',
        className
      )}
      data-placeholder={isFocused?placeholder:""}
      onInput={handleInput}
      onFocus={handleFocus}
      onKeyDown={handleKeyDown}
      onPaste={handlePaste}
      role="textbox"
    />
  );
};
