import { Block, BlockType, BlockVariant, SlashMenuItem } from '@/types';
import { nanoid } from 'nanoid';
import { registerBasicBlocks } from './BlockRegister';

/** 文档块注册表 */
const _blockRegistry: Record<string, BlockDef> = {}

export type BlockDef = {
  variant: BlockVariant;
  render: (data: any) => React.ReactNode;  // 渲染UI
  serializer?: (block: Block) => string;   // 转文本（用于纯文本导出）
  parser?: (text: string) => Block;        // 转块（用于纯文本导入）
  keywords?: string[];                     // 斜杠菜单关键词
  label?: string;                          // 斜杠菜单标签
}

export const registerBlock = (blockType: string, blockDef: BlockDef) => {
  console.log("[注册block]", blockType, blockDef);
  _blockRegistry[blockType] = blockDef;
}

registerBasicBlocks();

export const getSlashMenuItems = (): SlashMenuItem[] => {
  const result = []
  for (const blockType in _blockRegistry) {
    const blockDef = _blockRegistry[blockType]
    result.push({
      label: blockDef.label,
      blockType: blockType,
      keywords: blockDef.keywords,
    })
  }
  return result;
}

export const renderBlock = (block: Block): React.ReactNode => {
  const blockDef = _blockRegistry[block.type];
  if (!blockDef) {
    console.log(`Block type ${block.type} not registered`);
    // fallback to p
    return _blockRegistry['p'].render(block);
  }
  return blockDef.render(block);
}

export const createBlock = (
  type: BlockType,
  content: string = '',
  indent: number = 0,
  props?: Block['props']
): Block => {
  const blockDef = _blockRegistry[type];
  if(!blockDef) {
    console.log(`Block 类型${type} 未注册，渲染时将使用默认的 p 类型`);
  }
  const variant = blockDef.variant;
  console.log("[createBlock]", blockDef);
  return {
    id: nanoid(),
    variant,
    type,
    content,
    indent,
    props,
  };
};

export const getBlockVariant = (type: BlockType): BlockVariant => {
  const blockDef = _blockRegistry[type];
  if(!blockDef) {
    console.log(`Block 类型${type} 未注册，渲染时将使用默认的 p 类型`);
    return 'content';
  }
  return blockDef.variant;
}
