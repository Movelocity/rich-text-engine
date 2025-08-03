import { Block } from '@/types';
import { getBlockVariant } from '@/components/editor/BlockEngine';

export const serialize = (blocks: Block[]): string => {
  return JSON.stringify(blocks, null, 2);
};

export const deserialize = (json: string): Block[] => {
  try {
    const data = JSON.parse(json);
    
    // Validate the structure
    if (!Array.isArray(data)) {
      throw new Error('Invalid format: expected array');
    }
    
    return data.map((item: any) => {
      if (!item.id || !item.type || typeof item.content !== 'string' || typeof item.indent !== 'number') {
        throw new Error('Invalid block structure');
      }
      
      return {
        id: item.id,
        variant: getBlockVariant(item.type),
        type: item.type,
        content: item.content,
        indent: Math.max(0, Math.min(5, item.indent)), // Clamp between 0-5
        props: item.props || {},
      };
    });
  } catch (error) {
    console.error('Deserialization error:', error);
    return [];
  }
};

/** (Deprecated) 导出为markdown */
export const exportToMarkdown = (blocks: Block[]): string => {
  if (blocks.length === 0) return '';
  
  const result: string[] = [];
  let olCounter = 1; // 有序列表的全局计数器
  
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const prevBlock = i > 0 ? blocks[i - 1] : null;
    const nextBlock = i < blocks.length - 1 ? blocks[i + 1] : null;
    
    const indent = '  '.repeat(block.indent);
    let blockText = '';
    
    // 生成当前block的markdown文本
    switch (block.type) {
      case 'h1':
        blockText = `# ${block.content}`;
        break;
      case 'h2':
        blockText = `## ${block.content}`;
        break;
      case 'h3':
        blockText = `### ${block.content}`;
        break;
      case 'h4':
        blockText = `#### ${block.content}`;
        break;
      case 'h5':
        blockText = `##### ${block.content}`;
        break;
      case 'h6':
        blockText = `###### ${block.content}`;
        break;
      case 'quote':
        blockText = `${indent}> ${block.content}`;
        break;
      case 'ol-item':
        // 如果前一个不是有序列表项，重置计数器
        if (prevBlock?.type !== 'ol-item') {
          olCounter = block.props?.start || 1;
        }
        blockText = `${indent}${olCounter}. ${block.content}`;
        olCounter++;
        break;
      case 'ul-item':
        blockText = `${indent}- ${block.content}`;
        break;
      case 'todo':
        const checked = block.props?.checked ? 'x' : ' ';
        blockText = `${indent}- [${checked}] ${block.content}`;
        break;
      case 'divider':
        blockText = '---';
        break;
      case 'p':
      default:
        blockText = `${indent}${block.content}`;
        break;
    }
    
    result.push(blockText);
    
    // 根据转移规则添加适当的分隔符
    if (nextBlock) {
      const separator = getBlockSeparator(block, nextBlock);
      if (separator) {
        result.push(separator);
      }
    }
  }
  
  return result.join('\n');
};

/**
 * (Deprecated) 获取两个相邻block之间的分隔符
 * @param currentBlock 当前block
 * @param nextBlock 下一个block
 * @returns 分隔符字符串，如果不需要分隔符则返回null
 */
const getBlockSeparator = (currentBlock: Block, nextBlock: Block): string | null => {
  const isHeading = (type: string) => ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(type);
  const isList = (type: string) => ['ol-item', 'ul-item', 'todo'].includes(type);
  
  // 段落(p)与段落(p)之间空一行
  if (currentBlock.type === 'p' && nextBlock.type === 'p') {
    return ' ';
  }
  
  // 列表项之间直接换行（不需要额外分隔符）
  if (isList(currentBlock.type) && isList(nextBlock.type)) {
    return null;
  }
  
  // 相邻标题之间直接换行
  if (isHeading(currentBlock.type) && isHeading(nextBlock.type)) {
    return null;
  }
  
  // quote block之间要空一个>空行
  if (currentBlock.type === 'quote' && nextBlock.type === 'quote') {
    const indent = '  '.repeat(Math.min(currentBlock.indent, nextBlock.indent));
    return `${indent}>`;
  }
  
  // 分割线前后都空一行
  if (currentBlock.type === 'divider' || nextBlock.type === 'divider') {
    return ' ';
  }
  
  // 段落与其他类型之间空一行
  if (currentBlock.type === 'p' || nextBlock.type === 'p') {
    return '\n';
  }
  
  // 标题与非标题之间空一行
  if (isHeading(currentBlock.type) && !isHeading(nextBlock.type)) {
    return '\n';
  }
  
  // 非标题与标题之间空一行
  if (!isHeading(currentBlock.type) && isHeading(nextBlock.type)) {
    return '';
  }
  
  // quote与非quote之间空一行
  if (currentBlock.type === 'quote' && nextBlock.type !== 'quote') {
    return '';
  }
  
  if (currentBlock.type !== 'quote' && nextBlock.type === 'quote') {
    return '';
  }
  
  // 列表与非列表之间空一行
  if (isList(currentBlock.type) && !isList(nextBlock.type)) {
    return '';
  }
  
  if (!isList(currentBlock.type) && isList(nextBlock.type)) {
    return '';
  }
  
  // 默认情况下直接换行
  return null;
};
