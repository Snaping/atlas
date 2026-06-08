import { useEffect, useState } from 'react';
import { Search, RefreshCw, Upload, FolderOpen } from 'lucide-react';
import { useComponentStore } from '../../store';
import { ComponentCard } from './ComponentCard';
import { demoComponents } from '../../mock/demoComponents';

export const ComponentList = () => {
  const { components, setComponents, isLoading, setLoading, setError } =
    useComponentStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  useEffect(() => {
    setComponents(demoComponents);
  }, [setComponents]);

  const filteredComponents = components.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const { parseComponentSource } = await import('../../services/astParser');
      const parsedComponents = [];

      for (const file of Array.from(files)) {
        if (/\.(tsx?|jsx?)$/.test(file.name)) {
          const content = await file.text();
          const meta = await parseComponentSource(file.name, content);
          if (meta) {
            parsedComponents.push(meta);
          }
        }
      }

      if (parsedComponents.length > 0) {
        setComponents([...demoComponents, ...parsedComponents]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse files');
    } finally {
      setLoading(false);
    }

    e.target.value = '';
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);

    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;

    setLoading(true);
    setError(null);

    try {
      const { parseComponentSource } = await import('../../services/astParser');
      const parsedComponents = [];

      for (const file of Array.from(files)) {
        if (/\.(tsx?|jsx?)$/.test(file.name)) {
          const content = await file.text();
          const meta = await parseComponentSource(file.name, content);
          if (meta) {
            parsedComponents.push(meta);
          }
        }
      }

      if (parsedComponents.length > 0) {
        setComponents([...demoComponents, ...parsedComponents]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse files');
    } finally {
      setLoading(false);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-sm">组件库</h2>
          <label className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer transition-colors">
            <input
              type="file"
              multiple
              accept=".tsx,.ts,.jsx,.js"
              onChange={handleFileUpload}
              className="hidden"
            />
            <Upload className="w-4 h-4" />
          </label>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="搜索组件..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500/50 transition-colors"
          />
        </div>
      </div>

      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`flex-1 overflow-y-auto p-3 transition-colors ${
          isDraggingOver ? 'bg-blue-500/10' : ''
        }`}
      >
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-500">
            <RefreshCw className="w-8 h-8 animate-spin mb-2" />
            <p className="text-sm">解析中...</p>
          </div>
        ) : filteredComponents.length > 0 ? (
          <div className="space-y-2">
            {filteredComponents.map((component, index) => (
              <ComponentCard
                key={component.id}
                component={component}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-slate-500 border-2 border-dashed border-slate-700 rounded-lg">
            <FolderOpen className="w-10 h-10 mb-2 text-slate-600" />
            <p className="text-sm mb-1">没有找到组件</p>
            <p className="text-xs text-slate-600">
              拖拽 .tsx/.jsx 文件到此处
            </p>
          </div>
        )}
      </div>

      <div className="p-3 border-t border-slate-700">
        <p className="text-slate-500 text-xs text-center">
          拖拽组件到画布开始编辑
        </p>
      </div>
    </div>
  );
};
