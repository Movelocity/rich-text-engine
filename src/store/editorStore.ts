import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { Block, BlockType, EditorState, SlashMenuItem } from '@/types';
import { createBlock, canIndent, canOutdent, isList, isHeading, getNextOrderNumber } from '@/utils/blockUtils';

export const slashMenuItems: SlashMenuItem[] = [
  {
    id: 'h1',
    label: '大标题',
    description: '创建一级标题',
    icon: 'H1',
    blockType: 'h1',
    keywords: ['h1', 'heading', 'title1', '标题', '大标题', '#'],
  },
  {
    id: 'h2',
    label: '中标题',
    description: '创建二级标题',
    icon: 'H2',
    blockType: 'h2',
    keywords: ['h2', 'heading', 'title2', '标题', '中标题', '##'],
  },
  {
    id: 'h3',
    label: '小标题',
    description: '创建三级标题',
    icon: 'H3',
    blockType: 'h3',
    keywords: ['h3', 'heading', 'title3', '标题', '小标题', '###'],
  },
  // {  /** 不需要额外添加 */
  //   id: 'p',
  //   label: '正文',
  //   description: '创建段落文本',
  //   icon: 'Type',
  //   blockType: 'p',
  //   keywords: ['p', 'paragraph', 'text', '正文', '段落'],
  // },
  {
    id: 'ul-item',
    label: '无序列表',
    description: '创建项目符号列表',
    icon: 'List',
    blockType: 'ul-item',
    keywords: ['ul', 'bullet', 'list', '列表', '无序', '-'],
  },
  {
    id: 'ol-item',
    label: '有序列表',
    description: '创建数字编号列表',
    icon: 'ListOrdered',
    blockType: 'ol-item',
    keywords: ['ol', 'numbered', 'list', '列表', '有序', '1.'],
  },
  {
    id: 'todo',
    label: '任务清单',
    description: '创建可勾选的任务项',
    icon: 'CheckSquare',
    blockType: 'todo',
    keywords: ['todo', 'task', 'checkbox', '任务', '清单', '[]'],
  },
  {
    id: 'quote',
    label: '引用',
    description: '创建引用文本块',
    icon: 'Quote',
    blockType: 'quote',
    keywords: ['quote', 'blockquote', '引用', '>'],
  },
  {
    id: 'divider',
    label: '分割线',
    description: '插入分割线',
    icon: 'Minus',
    blockType: 'divider',
    keywords: ['divider', 'separator', 'hr', '分割线', '---'],
  },
];

interface EditorActions {
  // Block operations
  addBlock: (block: Block, atIndex?: number) => void;
  updateBlock: (id: string, updates: Partial<Block>) => void;
  deleteBlock: (id: string) => void;
  duplicateBlock: (id: string) => void;
  
  // Content operations
  updateBlockContent: (id: string, content: string) => void;
  
  // Focus management
  setFocusedBlock: (id: string | null) => void;
  
  // Indentation
  indentBlock: (id: string) => void;
  outdentBlock: (id: string) => void;
  
  // Block type conversion
  convertBlockType: (id: string, newType: BlockType) => void;
  
  // Keyboard handlers
  handleEnter: (blockId: string) => void;
  handleBackspace: (blockId: string, cursorAtStart: boolean) => void;
  handleTab: (blockId: string, shiftKey: boolean) => void;
  
  // Slash menu
  showSlashMenu: (blockId: string, position: { x: number; y: number }) => void;
  hideSlashMenu: () => void;
  setSlashMenuFilter: (filter: string) => void;
  applySlashMenuItem: (item: SlashMenuItem) => void;
  
  // Theme
  toggleTheme: () => void;
  
  // Todo operations
  toggleTodo: (id: string) => void;
  
  // Heading operations
  toggleFold: (id: string) => void;
  
  // Document operations
  loadDocument: (blocks: Block[]) => void;
  resetDocument: () => void;

  addStateCount: () => void
}

type EditorStore = EditorState & EditorActions;

const initialBlocks: Block[] = [
  createBlock('h1', '欢迎使用富文本编辑器'),
  createBlock('p', '输入 / 可以打开快捷功能菜单，选择不同的内容类型。'),
  createBlock('p', '试试这些功能：'),
  createBlock('ul-item', '输入 # 然后按空格即可创建标题'),
  createBlock('ul-item', '输入 - 然后按空格即可创建列表'),
  createBlock('ul-item', '输入 1. 然后按空格即可创建有序列表'),
  createBlock('ul-item', '使用 Tab 和 Shift+Tab 进行缩进和取消缩进'),
];
const MAX_COUNT = 10000000;

export const useEditorStore = create<EditorStore>()(immer((set, get) => ({
  // Initial state
  blocks: initialBlocks,
  focusedBlockId: null,
  isSlashMenuOpen: false,
  slashMenuPosition: null,
  slashMenuFilter: '',
  theme: 'dark',
  stateCount: 0,

  addStateCount: () => {
    set(state => {
      state.stateCount = (state.stateCount + 1) % MAX_COUNT
    })
  },
  
  // Block operations
  addBlock: (block, atIndex) => {
    set(state => {
      const index = atIndex ?? state.blocks.length;
      state.blocks.splice(index, 0, block);
    });
  },
  
  updateBlock: (id, updates) => {
    set(state => {
      const index = state.blocks.findIndex(b => b.id === id);
      if (index !== -1) {
        Object.assign(state.blocks[index], updates);
      }
    });
  },
  
  deleteBlock: (id) => {
    set(state => {
      const index = state.blocks.findIndex(b => b.id === id);
      if (index !== -1 && state.blocks.length > 1) {
        state.blocks.splice(index, 1);
        
        // Focus previous block if exists
        if (state.focusedBlockId === id) {
          const prevBlock = state.blocks[Math.max(0, index - 1)];
          state.focusedBlockId = prevBlock?.id || null;
        }
      }
    });
  },
  
  duplicateBlock: (id) => {
    set(state => {
      const index = state.blocks.findIndex(b => b.id === id);
      if (index !== -1) {
        const original = state.blocks[index];
        const duplicate = {
          ...original,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        };
        state.blocks.splice(index + 1, 0, duplicate);
      }
    });
  },
  
  updateBlockContent: (id, content) => {
    set(state => {
      const block = state.blocks.find(b => b.id === id);
      if (block) {
        block.content = content;
      }
    });
  },
  
  setFocusedBlock: (id) => {
    set(state => {
      state.focusedBlockId = id;
      state.stateCount = (state.stateCount + 1) % MAX_COUNT
    });
  },
  
  indentBlock: (id) => {
    set(state => {
      const block = state.blocks.find(b => b.id === id);
      if (block && canIndent(block)) {
        block.indent = Math.min(5, block.indent + 1);
      }
    });
  },
  
  outdentBlock: (id) => {
    set(state => {
      const block = state.blocks.find(b => b.id === id);
      if (block && canOutdent(block)) {
        block.indent = Math.max(0, block.indent - 1);
      }
    });
  },
  
  convertBlockType: (id, newType) => {
    set(state => {
      const block = state.blocks.find(b => b.id === id);
      if (block) {
        block.type = newType;
        
        // Reset certain props when converting
        if (block.props) {
          if (newType !== 'todo') delete block.props.checked;
          if (!isHeading(newType)) delete block.props.folded;
          if (newType !== 'ol-item') delete block.props.start;
        }
        
        // Set default props for certain types
        if (newType === 'todo') {
          block.props = { ...block.props, checked: false };
        }
      }
    });
  },
  
  handleEnter: (blockId) => {
    set(state => {
      const currentIndex = state.blocks.findIndex(b => b.id === blockId);
      if (currentIndex === -1) return;
      
      const currentBlock = state.blocks[currentIndex];
      
      if (isList(currentBlock.type) || currentBlock.type === 'todo' || currentBlock.type === 'quote') {
        // Create new item of same type with same indent
        const newBlock = createBlock(
          currentBlock.type,
          '',
          currentBlock.indent,
          currentBlock.type === 'todo' ? { checked: false } : undefined
        );
        state.blocks.splice(currentIndex + 1, 0, newBlock);
        state.focusedBlockId = newBlock.id;
      } else {
        // Create new paragraph
        const newBlock = createBlock('p', '', 0);
        state.blocks.splice(currentIndex + 1, 0, newBlock);
        state.focusedBlockId = newBlock.id;
      }
    });
  },
  
  handleBackspace: (blockId, cursorAtStart) => {
    if (!cursorAtStart) return;

    const isContentEmpty = (c: string) => {
      return !c || c === "<br>"
    }
    
    set(state => {
      const currentIndex = state.blocks.findIndex(b => b.id === blockId);
      if (currentIndex === -1) return;
      
      const currentBlock = state.blocks[currentIndex];
      
      if (canOutdent(currentBlock)) {
        // Reduce indent
        currentBlock.indent = Math.max(0, currentBlock.indent - 1);
      } else if (currentBlock.type !== 'p') {
        // Convert to paragraph
        currentBlock.type = 'p';
        currentBlock.indent = 0;
        currentBlock.props = {};
      } else if (isContentEmpty(currentBlock.content) && state.blocks.length > 1) {
        // Delete empty paragraph and focus previous
        state.blocks.splice(currentIndex, 1);
        if (currentIndex > 0) {
          state.focusedBlockId = state.blocks[currentIndex - 1].id;
        } else if (state.blocks.length > 0) {
          state.focusedBlockId = state.blocks[0].id;
        }
      } else if (currentIndex > 0 && isContentEmpty(currentBlock.content)) {
        // If current block is empty and not the first block, merge with previous
        const previousBlock = state.blocks[currentIndex - 1];
        state.blocks.splice(currentIndex, 1);
        state.focusedBlockId = previousBlock.id;
      }
    });
  },
  
  handleTab: (blockId, shiftKey) => {
    const actions = get();
    if (shiftKey) {
      actions.outdentBlock(blockId);
    } else {
      actions.indentBlock(blockId);
    }
  },
  
  showSlashMenu: (blockId, position) => {
    set(state => {
      state.isSlashMenuOpen = true;
      state.slashMenuPosition = position;
      state.focusedBlockId = blockId;
      state.slashMenuFilter = '';
    });
  },
  
  hideSlashMenu: () => {
    set(state => {
      state.isSlashMenuOpen = false;
      state.slashMenuPosition = null;
      state.slashMenuFilter = '';
    });
  },
  
  setSlashMenuFilter: (filter) => {
    set(state => {
      state.slashMenuFilter = filter;
      console.log("setSlashMenuFilter", filter)
    });
  },
  
  applySlashMenuItem: (item) => {
    set(state => {
      if (state.focusedBlockId) {
        const block = state.blocks.find(b => b.id === state.focusedBlockId);
        if (block) {
          block.type = item.blockType;
          block.content = '';
          
          // Set appropriate props
          if (item.blockType === 'todo') {
            block.props = { checked: false };
          } else {
            block.props = {};
          }
        }
      }
      
      state.isSlashMenuOpen = false;
      state.slashMenuPosition = null;
      state.slashMenuFilter = '';
    });
  },
  
  toggleTheme: () => {
    set(state => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    });
  },
  
  toggleTodo: (id) => {
    set(state => {
      const block = state.blocks.find(b => b.id === id);
      if (block && block.type === 'todo') {
        if (!block.props) block.props = {};
        block.props.checked = !block.props.checked;
      }
    });
  },
  
  toggleFold: (id) => {
    set(state => {
      const block = state.blocks.find(b => b.id === id);
      if (block && isHeading(block.type)) {
        if (!block.props) block.props = {};
        block.props.folded = !block.props.folded;
      }
    });
  },
  
  loadDocument: (blocks) => {
    set(state => {
      state.blocks = blocks;
      state.focusedBlockId = null;
    });
  },
  
  resetDocument: () => {
    set(state => {
      state.blocks = [createBlock('p', '')];
      state.focusedBlockId = null;
    });
  },
})));
