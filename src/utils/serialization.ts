import { Block } from '@/types';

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

export const exportToMarkdown = (blocks: Block[]): string => {
  return blocks.map(block => {
    const indent = '  '.repeat(block.indent);
    
    switch (block.type) {
      case 'h1':
        return `# ${block.content}`;
      case 'h2':
        return `## ${block.content}`;
      case 'h3':
        return `### ${block.content}`;
      case 'h4':
        return `#### ${block.content}`;
      case 'h5':
        return `##### ${block.content}`;
      case 'h6':
        return `###### ${block.content}`;
      case 'quote':
        return `${indent}> ${block.content}`;
      case 'ol-item':
        return `${indent}${block.props?.start || 1}. ${block.content}`;
      case 'ul-item':
        return `${indent}- ${block.content}`;
      case 'todo':
        const checked = block.props?.checked ? 'x' : ' ';
        return `${indent}- [${checked}] ${block.content}`;
      case 'divider':
        return '---';
      default:
        return `${indent}${block.content}`;
    }
  }).join('\n\n');
};
