export type BlockType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'ol-item' | 'ul-item' | 'quote' | 'todo' | 'divider';

export interface Block {
  id: string;
  type: BlockType;
  content: string;
  indent: number; // 0-5
  props?: {
    checked?: boolean; // for 'todo'
    folded?: boolean; // for 'h1'-'h6'
    start?: number; // for 'ol-item'
  };
}

export interface SlashMenuItem {
  id: string;
  label: string;
  description: string;
  icon: string;
  blockType: BlockType;
  keywords: string[];
}

export interface EditorState {
  blocks: Block[];
  focusedBlockId: string | null;
  isSlashMenuOpen: boolean;
  slashMenuPosition: { x: number; y: number } | null;
  slashMenuFilter: string;
  theme: 'light' | 'dark';
}

export interface Position {
  blockId: string;
  offset: number;
}
