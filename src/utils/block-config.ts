import { BlockType, SlashMenuItem } from "@/types";

export const slashMenuItems: SlashMenuItem[] = [
  {
    id: 'h1',
    label: '大标题',
    description: '创建一级标题',
    icon: 'H1',
    blockType: 'h1',
    keywords: ['h1', 'heading', 'title1', '#'],
  },
  {
    id: 'h2',
    label: '中标题',
    description: '创建二级标题',
    icon: 'H2',
    blockType: 'h2',
    keywords: ['h2', 'heading', 'title2', '##'],
  },
  {
    id: 'h3',
    label: '小标题',
    description: '创建三级标题',
    icon: 'H3',
    blockType: 'h3',
    keywords: ['h3', 'heading', 'title3', '###'],
  },
  {
    id: 'ul-item',
    label: '无序列表',
    description: '创建项目符号列表',
    icon: 'List',
    blockType: 'ul-item',
    keywords: ['ul', 'bullet', 'list',  '-'],
  },
  {
    id: 'ol-item',
    label: '有序列表',
    description: '创建数字编号列表',
    icon: 'ListOrdered',
    blockType: 'ol-item',
    keywords: ['ol', 'numbered', 'list', '1.'],
  },
  {
    id: 'todo',
    label: '任务清单',
    description: '创建可勾选的任务项',
    icon: 'CheckSquare',
    blockType: 'todo',
    keywords: ['todo', 'task', 'checkbox',  '[]'],
  },
  {
    id: 'quote',
    label: '引用',
    description: '创建引用文本块',
    icon: 'Quote',
    blockType: 'quote',
    keywords: ['quote', 'blockquote', '>'],
  },
  {
    id: 'divider',
    label: '分割线',
    description: '插入分割线',
    icon: 'Minus',
    blockType: 'divider',
    keywords: ['divider', 'separator', 'hr', '---'],
  },
  {
    id: 'image',
    label: '图片',
    description: '插入图片',
    icon: 'Image',
    blockType: 'image',
    keywords: ['image', 'img', 'picture'],
  },
  {
    id: 'code-block',
    label: '代码块',
    description: '插入代码块',
    icon: 'Code',
    blockType: 'code-block',
    keywords: ['code', 'code-block', 'codeblock', '```'],
  },
];

export const displays: Record<BlockType, string> = {
  h1: '大标题',
  h2: '中标题',
  h3: '小标题',
  h4: '标题4',
  h5: '标题5',
  h6: '标题6',
  p: '正文',
  'ol-item': '有序列表',
  'ul-item': '无序列表',
  quote: '引用',
  todo: '任务清单',
  divider: '分割线',
  image: '图片',
  'code-block': '代码块',
};

export const getBlockDisplay = (type: BlockType): string => {
  return displays[type];
};