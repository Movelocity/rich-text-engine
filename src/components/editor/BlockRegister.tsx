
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

const parseHeader = ({ block }: SerializerContext) => {
  const level = block.indent + 1;
  return `#`.repeat(level) + ' ' + block.content;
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
    serializer: ({ block }: SerializerContext) => block.content,
  });

  registerBlock('ol-item', {
    render: (data: Block) => <ListBlock block={data} />,
    variant: 'content',
    keywords: ['ol-item', 'ordered-list', 'ol'],
    label: '有序列表',
  });

  registerBlock('ul-item', {
    render: (data: Block) => <ListBlock block={data} />,
    variant: 'content',
    keywords: ['ul-item', 'unordered-list', 'ul'],
    label: '无序列表',
  });

  registerBlock('quote', {
    render: (data: Block) => <QuoteBlock block={data} />,
    variant: 'content',
    keywords: ['quote', 'blockquote'],
    label: '引用',
    serializer: ({ block }: SerializerContext) => {
      return `> ${block.content}`;
    },
  });

  registerBlock('todo', {
    render: (data: Block) => <TodoBlock block={data} />,
    variant: 'content',
    keywords: ['todo', 'task'],
    label: '待办事项',
    serializer: ({ block }: SerializerContext) => {
      const checked = block.props?.checked ? 'x' : ' ';
      return `- [${checked}] ${block.content}`;
    },
  });

  registerBlock('divider', {
    render: (data: Block) => <DividerBlock block={data} />,
    variant: 'component',
    keywords: ['divider', 'hr'],
    label: '分割线',
    serializer: ({ block }: SerializerContext) => {
      return '---';
    },
  });

  registerBlock('image', {
    render: (data: Block) => <ImageBlock block={data} />,
    variant: 'component',
    keywords: ['image', 'img', 'picture'],
    label: '图片',
    serializer: ({ block }: SerializerContext) => {
      const src = block.props?.src || '';
      const alt = block.props?.alt || '';
      return `![${alt}](${src})`;
    },
  });

  registerBlock('code-block', {
    render: (data: Block) => <CodeBlock block={data} />,
    variant: 'component',
    keywords: ['code', 'code-block', 'codeblock', '```'],
    label: '代码块',
    serializer: ({ block }: SerializerContext) => {
      const language = block.props?.language || 'plain-text';
      return `\`\`\`${language}\n${block.content}\n\`\`\``;
    },
  });
}
