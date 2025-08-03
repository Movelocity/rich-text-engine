export type BlockType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'ol-item' | 'ul-item' | 'quote' | 'todo' | 'divider' | 'image' | 'code-block';

/**
 * 第一类：content
 * 第二类: component, 用于插入组件
 */
export type BlockVariant = 'content' | 'component'

export interface Block {
  id: string;
  variant: BlockVariant;
  type: BlockType;
  content: string;
  indent: number; // 0-5
  // props?: {
  //   checked?: boolean; // for 'todo'
  //   folded?: boolean; // for 'h1'-'h6'
  //   start?: number; // for 'ol-item'
  //   src?: string; // for 'image'
  //   alt?: string; // for 'image'
  //   language?: string; // for 'code-block'
  // };
  props?: Record<string, any>;
}

export interface SlashMenuItem {
  label: string;
  blockType: BlockType;
  keywords: string[];
  description?: string;
}

/**
 * 富文本编辑引擎，状态管理
 * @blocks: 所有内容块
 * @focusedBlockId: 上下切换或鼠标点击时应该进入编辑状态的内容块
 * @isSlashMenuOpen: 斜杠快捷面板开启状态
 * @slashMenuPosition: 斜杠快捷面板开启位置
 * @slashMenuFilter: 斜杠快捷面板的过滤条件
 * @theme: 编辑器主题
 * @stateCount: 状态计数，用于辅助更新react状态
 */
export interface EditorState {
  blocks: Block[];
  focusedBlockId: string | null;
  isSlashMenuOpen: boolean;
  slashMenuPosition: { x: number; y: number } | null;
  slashMenuFilter: string;
  theme: 'light' | 'dark';
  stateCount: number
}

export interface Position {
  blockId: string;
  offset: number;
}
