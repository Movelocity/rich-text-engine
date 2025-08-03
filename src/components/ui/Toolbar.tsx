import React from 'react';
import { Download, Upload, RotateCcw, Save, RotateCw, FileJson, SquareChevronRight } from 'lucide-react';
import { useEditorStore } from '@/components/editor/editorStore';
import { serialize, deserialize, exportToMarkdown } from '@/utils/serialization';
import { serializeBlocks } from '@/components/editor/BlockEngine';
// import { createBlock } from '@/utils/blockUtils';
import { cn } from '@/utils/cn';

export const Toolbar: React.FC = () => {
  const { blocks, loadDocument, resetDocument } = useEditorStore();

  const handleExportJSON = () => {
    const jsonData = serialize(blocks);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportMarkdown = () => {
    const markdown = serializeBlocks(blocks);
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportMdToConsole = () => {
    console.log(blocks)
    const markdown = serializeBlocks(blocks);
    console.log(markdown);
  }

  const handleImportJSON = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const jsonText = e.target?.result as string;
            const blocks = deserialize(jsonText);
            if (blocks.length > 0) {
              loadDocument(blocks);
            } else {
              alert('无效的文件格式');
            }
          } catch (error) {
            alert('导入失败：' + (error as Error).message);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleSaveToLocalStorage = () => {
    try {
      const jsonData = serialize(blocks);
      localStorage.setItem('editor-document', jsonData);
      localStorage.setItem('editor-document-timestamp', Date.now().toString());
      
      // Show temporary success message
      // const button = document.activeElement as HTMLButtonElement;
      // const originalText = button?.textContent;
      // if (button) {
      //   button.textContent = '已保存';
      //   setTimeout(() => {
      //     button.textContent = originalText;
      //   }, 1000);
      // }
    } catch (error) {
      alert('保存失败：' + (error as Error).message);
    }
  };

  const handleLoadFromLocalStorage = () => {
    try {
      const savedData = localStorage.getItem('editor-document');
      if (savedData) {
        const blocks = deserialize(savedData);
        loadDocument(blocks);
      } else {
        alert('没有找到已保存的文档');
      }
    } catch (error) {
      alert('加载失败：' + (error as Error).message);
    }
  };

  const handleReset = () => {
    if (confirm('确定要清空文档吗？这操作不可撤销。')) {
      resetDocument();
    }
  };

  return (
    <div className={cn(
      'fixed top-4 left-4 z-40',
      'flex items-center gap-2',
      'bg-background/80 backdrop-blur-sm',
      'border border-border rounded-lg p-2',
      'shadow-lg'
    )}>
      <button
        onClick={handleSaveToLocalStorage}
        className={toolbarButtonClass}
        title="保存到本地存储"
      >
        <Save className="w-4 h-4" />
      </button>
      
      <button
        onClick={handleLoadFromLocalStorage}
        className={toolbarButtonClass}
        title="从本地存储加载"
      >
        <RotateCw className="w-4 h-4" />
      </button>

      <div className="w-px h-6 bg-border" />
      
      <button
        onClick={handleImportJSON}
        className={toolbarButtonClass}
        title="导入JSON文件"
      >
        <FileJson className="w-4 h-4" />
      </button>
      
      <button
        onClick={handleExportJSON}
        className={toolbarButtonClass}
        title="导出JSON文件"
      >
        <Download className="w-4 h-4" />
      </button>
      
      <button
        onClick={handleExportMarkdown}
        className={toolbarButtonClass}
        title="导出Markdown文件"
      >
        <Download className="w-4 h-4" />
      </button>

      <button
        onClick={handleExportMdToConsole}
        className={toolbarButtonClass}
        title="导出Markdown到控制台"
      >
        <SquareChevronRight className="w-4 h-4" />
      </button>
      
      <div className="w-px h-6 bg-border" />
      
      <button
        onClick={handleReset}
        className={cn(toolbarButtonClass, 'text-red-500 hover:text-red-600')}
        title="清空文档"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
};

const toolbarButtonClass = cn(
  'p-1.5 rounded-md',
  'text-muted-foreground hover:text-foreground',
  'hover:bg-muted transition-colors',
  'focus:outline-none focus:ring-2 focus:ring-primary/20'
);

const toolbarBlueButtonClass = cn(
  'flex items-center gap-2 px-3 py-1.5 text-sm',
  'bg-primary text-primary-foreground rounded-md',
  'hover:bg-primary/90 transition-colors',
  'focus:outline-none focus:ring-2 focus:ring-primary/20'
)