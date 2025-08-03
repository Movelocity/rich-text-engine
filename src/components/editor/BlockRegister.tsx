
import { Block } from '@/types';
import { registerBlock, SerializerContext } from "./BlockEngine"
import { HeadingBlock } from '@/components/blocks/HeadingBlock';
import { ParagraphBlock } from '@/components/blocks/ParagraphBlock';
import { ListBlock } from '@/components/blocks/ListBlock';
import { QuoteBlock } from '@/components/blocks/QuoteBlock';
import { TodoBlock } from '@/components/blocks/TodoBlock';
import { DividerBlock } from '@/components/blocks/DividerBlock';
import { ImageBlock } from '@/components/blocks/ImageBlock';
import { CodeBlock } from '@/components/blocks/CodeBlock';

const parseHeader = ({ block, nextBlock }: SerializerContext) => {
  const level = block.indent + 1;
  let result = `#`.repeat(level) + ' ' + block.content;
  
  // 标题与非标题之间空一行
  if (nextBlock && !['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(nextBlock.type)) {
    result += '\n';
  }
  
  return result;
}

export const registerBasicBlocks = () => {
  // h1
  registerBlock('h1', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h1', 'heading', 'title1', '#'],
    label: '标题',
    serializer: parseHeader,
  });

  // h2
  registerBlock('h2', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h2', 'heading', 'title2', '##'],
    label: '小标题',
    serializer: parseHeader,
  });

  // h3
  registerBlock('h3', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h3', 'heading', 'title3', '###'],
    label: '小标题',
    serializer: parseHeader,
  });

  // h4
  registerBlock('h4', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h4', 'heading', 'title4', '####'],
    label: '小标题',
    serializer: parseHeader,
  });

  // h5
  registerBlock('h5', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h5', 'heading', 'title5', '#####'],
    label: '小标题',
    serializer: parseHeader,
  });

  // h6
  registerBlock('h6', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h6', 'heading', 'title6', '######'],
    label: '小标题',
    serializer: parseHeader,
  });

  registerBlock('p', {
    render: (data: Block) => <ParagraphBlock block={data} />,
    variant: 'content',
    keywords: ['p', 'paragraph'],
    label: '段落',
    serializer: ({ block, nextBlock }: SerializerContext) => {
      let result = block.content;
      
      // 段落与段落之间空一行
      if (nextBlock && nextBlock.type === 'p') {
        result += '\n';
      }
      // 段落与其他类型之间空一行
      else if (nextBlock && nextBlock.type !== 'p') {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('ol-item', {
    render: (data: Block) => <ListBlock block={data} />,
    variant: 'content',
    keywords: ['ol-item', 'ordered-list', 'ol'],
    label: '有序列表',
    serializer: ({ block, prevBlock, nextBlock }: SerializerContext) => {
      const indent = '  '.repeat(block.indent);
      // 有序列表项的编号逻辑
      let itemNumber = 1;
      if (prevBlock?.type === 'ol-item') {
        // 如果前一个也是有序列表项，递增编号
        itemNumber = (prevBlock.props?.itemNumber || 0) + 1;
      } else {
        // 重新开始计数
        itemNumber = block.props?.start || 1;
      }
      
      let result = `${indent}${itemNumber}. ${block.content}`;
      
      // 列表与非列表之间空一行
      if (nextBlock && !['ol-item', 'ul-item', 'todo'].includes(nextBlock.type)) {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('ul-item', {
    render: (data: Block) => <ListBlock block={data} />,
    variant: 'content',
    keywords: ['ul-item', 'unordered-list', 'ul'],
    label: '无序列表',
    serializer: ({ block, nextBlock }: SerializerContext) => {
      const indent = '  '.repeat(block.indent);
      let result = `${indent}- ${block.content}`;
      
      // 列表与非列表之间空一行
      if (nextBlock && !['ol-item', 'ul-item', 'todo'].includes(nextBlock.type)) {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('quote', {
    render: (data: Block) => <QuoteBlock block={data} />,
    variant: 'content',
    keywords: ['quote', 'blockquote'],
    label: '引用',
    serializer: ({ block, prevBlock, nextBlock }: SerializerContext) => {
      const indent = '  '.repeat(block.indent);
      let result = `${indent}> ${block.content}`;
      
      // quote block之间要空一个>空行
      if (nextBlock && nextBlock.type === 'quote') {
        const nextIndent = '  '.repeat(Math.min(block.indent, nextBlock.indent));
        result += `\n${nextIndent}>`;
      }
      // quote与非quote之间空一行
      else if (nextBlock && nextBlock.type !== 'quote') {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('todo', {
    render: (data: Block) => <TodoBlock block={data} />,
    variant: 'content',
    keywords: ['todo', 'task'],
    label: '待办事项',
    serializer: ({ block, prevBlock, nextBlock }: SerializerContext) => {
      const indent = '  '.repeat(block.indent);
      const checked = block.props?.checked ? 'x' : ' ';
      let result = `${indent}- [${checked}] ${block.content}`;
      
      // 列表与非列表之间空一行
      if (nextBlock && !['ol-item', 'ul-item', 'todo'].includes(nextBlock.type)) {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('divider', {
    render: (data: Block) => <DividerBlock block={data} />,
    variant: 'component',
    keywords: ['divider', 'hr'],
    label: '分割线',
    serializer: ({ nextBlock }: SerializerContext) => {
      let result = '---';
      
      // 分割线前后都空一行
      if (nextBlock) {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('image', {
    render: (data: Block) => <ImageBlock block={data} />,
    variant: 'component',
    keywords: ['image', 'img', 'picture'],
    label: '图片',
    serializer: ({ block, prevBlock, nextBlock }: SerializerContext) => {
      const src = block.props?.src || '';
      const alt = block.props?.alt || '';
      let result = `![${alt}](${src})`;
      
      // 图片与其他块之间空一行
      if (nextBlock) {
        result += '\n';
      }
      
      return result;
    },
  });

  registerBlock('code-block', {
    render: (data: Block) => <CodeBlock block={data} />,
    variant: 'component',
    keywords: ['code', 'code-block', 'codeblock', '```'],
    label: '代码块',
    serializer: ({ block, prevBlock, nextBlock }: SerializerContext) => {
      const language = block.props?.language || 'plain-text';
      let result = `\`\`\`${language}\n${block.content}\n\`\`\``;
      
      // 代码块与其他块之间空一行
      if (nextBlock) {
        result += '\n';
      }
      
      return result;
    },
  });
}
