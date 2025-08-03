
import { Block } from '@/types';
import { registerBlock } from "./BlockEngine"
import { HeadingBlock } from '@/components/blocks/HeadingBlock';
import { ParagraphBlock } from '@/components/blocks/ParagraphBlock';
import { ListBlock } from '@/components/blocks/ListBlock';
import { QuoteBlock } from '@/components/blocks/QuoteBlock';
import { TodoBlock } from '@/components/blocks/TodoBlock';
import { DividerBlock } from '@/components/blocks/DividerBlock';
import { ImageBlock } from '@/components/blocks/ImageBlock';
import { CodeBlock } from '@/components/blocks/CodeBlock';

export const registerBasicBlocks = () => {
  // h1
  registerBlock('h1', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h1', 'heading', 'title1', '#'],
    label: '标题',
  });

  // h2
  registerBlock('h2', {
    render: (data: Block) => <HeadingBlock block={data} />,
    variant: 'content',
    keywords: ['h2', 'heading', 'title2', '##'],
    label: '小标题',
  });

  // ignore h3 to h6 temporaryly

  registerBlock('p', {
    render: (data: Block) => <ParagraphBlock block={data} />,
    variant: 'content',
    keywords: ['p', 'paragraph'],
    label: '段落',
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
  });

  registerBlock('todo', {
    render: (data: Block) => <TodoBlock block={data} />,
    variant: 'content',
    keywords: ['todo', 'task'],
    label: '待办事项',
  });

  registerBlock('divider', {
    render: (data: Block) => <DividerBlock block={data} />,
    variant: 'component',
    keywords: ['divider', 'hr'],
    label: '分割线',
  });

  registerBlock('image', {
    render: (data: Block) => <ImageBlock block={data} />,
    variant: 'component',
    keywords: ['image', 'img', 'picture'],
    label: '图片',
  });

  registerBlock('code-block', {
    render: (data: Block) => <CodeBlock block={data} />,
    variant: 'component',
    keywords: ['code', 'code-block', 'codeblock', '```'],
    label: '代码块',
  });
}
