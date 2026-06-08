import { useMemo, useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Code2 } from 'lucide-react';
import { useStyleStore, useCanvasStore, useComponentStore } from '../../store';
import type { ExportFormat } from '../../types';
import { generateCode } from '../../services';
import { CodeTabs } from './CodeTabs';
import { ExportButtons } from './ExportButtons';

const editorOptions = {
  minimap: { enabled: false },
  fontSize: 13,
  fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
  lineNumbers: 'on' as const,
  scrollBeyondLastLine: false,
  automaticLayout: true,
  readOnly: true,
  wordWrap: 'on' as const,
  wrappingIndent: 'indent' as const,
  tabSize: 2,
  renderWhitespace: 'none' as const,
  smoothScrolling: true,
  cursorBlinking: 'smooth' as const,
};

const languageMap: Record<ExportFormat, string> = {
  react: 'typescript',
  vue: 'html',
  tailwind: 'typescript',
};

export const CodeEditor = () => {
  const { activeFormat, setActiveFormat } = useStyleStore();
  const { getSelectedInstance } = useCanvasStore();
  const { getComponentById } = useComponentStore();
  const [code, setCode] = useState<Record<ExportFormat, string>>({
    react: '// Select a component on the canvas to see generated code',
    vue: '// Select a component on the canvas to see generated code',
    tailwind: '// Select a component on the canvas to see generated code',
  });

  const selectedInstance = getSelectedInstance();
  const component = selectedInstance
    ? getComponentById(selectedInstance.componentId)
    : undefined;

  useEffect(() => {
    if (component && selectedInstance) {
      const generated = generateCode(component, selectedInstance);
      setCode(generated);
    } else {
      setCode({
        react: '// Select a component on the canvas to see generated code',
        vue: '// Select a component on the canvas to see generated code',
        tailwind: '// Select a component on the canvas to see generated code',
      });
    }
  }, [component, selectedInstance]);

  const handleFormatChange = (format: ExportFormat) => {
    setActiveFormat(format);
  };

  const currentCode = code[activeFormat];

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-700 bg-slate-900/50">
        <div className="flex items-center gap-3">
          <Code2 className="w-4 h-4 text-slate-400" />
          <CodeTabs activeFormat={activeFormat} onChange={handleFormatChange} />
          {component && selectedInstance && (
            <span className="text-xs text-slate-500 font-mono">
              {component.name}.{activeFormat === 'vue' ? 'vue' : 'tsx'}
            </span>
          )}
        </div>
        <ExportButtons
          code={currentCode}
          componentName={component?.name || ''}
          format={activeFormat}
        />
      </div>
      <div className="flex-1 overflow-hidden">
        <Editor
          height="100%"
          language={languageMap[activeFormat]}
          value={currentCode}
          options={editorOptions}
          theme="vs-dark"
          loading={
            <div className="h-full flex items-center justify-center text-slate-500 text-sm">
              Loading editor...
            </div>
          }
        />
      </div>
    </div>
  );
};
