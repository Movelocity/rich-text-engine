import { nanoid } from 'nanoid';
import { Block, BlockType } from '@/types';

export const createBlock = (
  type: BlockType,
  content: string = '',
  indent: number = 0,
  props?: Block['props']
): Block => {
  return {
    id: nanoid(),
    type,
    content,
    indent,
    props,
  };
};

export const isHeading = (type: BlockType): boolean => {
  return ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(type);
};

export const isList = (type: BlockType): boolean => {
  return ['ol-item', 'ul-item'].includes(type);
};

export const getHeadingLevel = (type: BlockType): number => {
  if (!isHeading(type)) return 0;
  return parseInt(type.charAt(1));
};

export const canIndent = (block: Block): boolean => {
  return block.indent < 5 && (isList(block.type) || block.type === 'quote' || block.type === 'todo');
};

export const canOutdent = (block: Block): boolean => {
  return block.indent > 0;
};

export const getBlockDisplay = (type: BlockType): string => {
  const displays: Record<BlockType, string> = {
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
  };
  return displays[type];
};

export const getNextOrderNumber = (blocks: Block[], currentIndex: number): number => {
  const currentBlock = blocks[currentIndex];
  if (currentBlock?.type !== 'ol-item') return 1;
  
  let orderNumber = 1;
  
  // Look backwards for the previous item at the same indent level
  for (let i = currentIndex - 1; i >= 0; i--) {
    const block = blocks[i];
    if (block.type === 'ol-item' && block.indent === currentBlock.indent) {
      orderNumber = (block.props?.start || 1) + 1;
      break;
    }
    if (block.type === 'ol-item' && block.indent < currentBlock.indent) {
      break;
    }
  }
  
  return orderNumber;
};

// Calculate all ordered list numbers for proper hierarchical numbering
export const calculateOrderedListNumbers = (blocks: Block[]): Record<string, string> => {
  const numbers: Record<string, string> = {};
  const counters: number[] = [0, 0, 0, 0, 0, 0]; // Support up to 6 indent levels
  
  blocks.forEach((block, index) => {
    if (block.type === 'ol-item') {
      const indent = Math.min(block.indent, 5);
      
      // Reset deeper level counters
      for (let i = indent + 1; i < counters.length; i++) {
        counters[i] = 0;
      }
      
      // Increment current level counter
      counters[indent]++;
      
      // Generate the display number based on indent level
      let displayNumber = '';
      if (indent === 0) {
        displayNumber = counters[0].toString();
      } else if (indent === 1) {
        displayNumber = getLetter(counters[1]);
      } else if (indent === 2) {
        displayNumber = getRomanNumeral(counters[2]);
      } else if (indent === 3) {
        displayNumber = counters[3].toString();
      } else if (indent === 4) {
        displayNumber = getLetter(counters[4]);
      } else {
        displayNumber = getRomanNumeral(counters[5]);
      }
      
      numbers[block.id] = displayNumber;
    }
  });
  
  return numbers;
};

// Convert number to letter (1=a, 2=b, etc.)
const getLetter = (num: number): string => {
  return String.fromCharCode(96 + num); // 'a' = 97
};

// Convert number to lowercase roman numeral
const getRomanNumeral = (num: number): string => {
  const romanNumerals = [
    { value: 1000, numeral: 'm' },
    { value: 900, numeral: 'cm' },
    { value: 500, numeral: 'd' },
    { value: 400, numeral: 'cd' },
    { value: 100, numeral: 'c' },
    { value: 90, numeral: 'xc' },
    { value: 50, numeral: 'l' },
    { value: 40, numeral: 'xl' },
    { value: 10, numeral: 'x' },
    { value: 9, numeral: 'ix' },
    { value: 5, numeral: 'v' },
    { value: 4, numeral: 'iv' },
    { value: 1, numeral: 'i' }
  ];
  
  let result = '';
  for (const { value, numeral } of romanNumerals) {
    while (num >= value) {
      result += numeral;
      num -= value;
    }
  }
  return result;
};
