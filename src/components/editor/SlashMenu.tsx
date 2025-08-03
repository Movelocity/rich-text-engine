import React, { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import { useEditorStore, slashMenuItems } from '@/store/editorStore';
import { SlashMenuItem } from '@/types';
import { cn } from '@/utils/cn';

export const SlashMenu: React.FC = () => {
  const {
    isSlashMenuOpen,
    slashMenuPosition,
    slashMenuFilter,
    hideSlashMenu,
    applySlashMenuItem,
  } = useEditorStore();
  
  const menuRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filteredItems, setFilteredItems] = useState<SlashMenuItem[]>([]);
  
  useEffect(() => {
    // setSelectedIndex(0);
    if (slashMenuFilter === '') {
      console.log("slashMenuFilter is strangly empty")
      return
    }
    const searchText = slashMenuFilter.toLowerCase();
    console.log("searchText", searchText)
    setFilteredItems(slashMenuItems.filter(item => {
      return (
        item.label.toLowerCase().includes(searchText) ||
        item.description.toLowerCase().includes(searchText) ||
        item.keywords.some(keyword => keyword.toLowerCase().includes(searchText))
      );
    }));

  }, [slashMenuFilter]);
  
  // Auto scroll selected item into view
  useEffect(() => {
    if (menuRef.current && selectedIndex >= 0) {
      const selectedElement = menuRef.current.children[selectedIndex] as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest'
        });
      }
    }
  }, [selectedIndex]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isSlashMenuOpen) return;
      
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex(prev => Math.min(prev + 1, filteredItems.length - 1));
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredItems[selectedIndex]) {
            applySlashMenuItem(filteredItems[selectedIndex]);
          }
          break;
        case 'Escape':
          e.preventDefault();
          hideSlashMenu();
          break;
        case 'Backspace':
          if (slashMenuFilter === '') {
            hideSlashMenu();
          }
          break;
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSlashMenuOpen, selectedIndex, filteredItems, slashMenuFilter, applySlashMenuItem, hideSlashMenu]);
  
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        hideSlashMenu();
      }
    };
    
    if (isSlashMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isSlashMenuOpen, hideSlashMenu]);
  
  if (!isSlashMenuOpen || !slashMenuPosition) return null;
  
  return (
    <div
      ref={menuRef}
      className={cn(
        'fixed z-50 w-72 max-h-96 overflow-y-hidden',
        'bg-background border border-border rounded-lg shadow-xl',
        'py-2'
      )}
      style={{
        left: slashMenuPosition.x,
        top: slashMenuPosition.y,
      }}
    >
      {filteredItems.length === 0 ? (
        <div className="px-3 py-2 text-sm text-muted-foreground">
          没有找到匹配的项目
        </div>
      ) : (
        filteredItems.map((item, index) => {
          const IconComponent = (Icons as any)[item.icon] || Icons.Type;
          
          return (
            <button
              key={item.id}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 text-left',
                'transition-colors duration-150',
                'hover:bg-muted focus:bg-muted focus:outline-none',
                index === selectedIndex && 'bg-muted'
              )}
              onClick={() => applySlashMenuItem(item)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div className={cn(
                'flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center',
                'bg-primary/10 text-primary'
              )}>
                <IconComponent className="w-4 h-4" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-foreground">
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground truncate">
                  {item.description}
                </div>
              </div>
            </button>
          );
        })
      )}
    </div>
  );
};
