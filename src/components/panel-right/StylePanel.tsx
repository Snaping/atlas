import { useMemo } from 'react';
import { Settings, RotateCcw, Box } from 'lucide-react';
import { useCanvasStore, useComponentStore } from '../../store';
import { categoryOrder, type StyleCategory, type StyleProperty } from '../../types';
import { PropertyGroup } from './PropertyGroup';

export const StylePanel = () => {
  const { selectedInstanceId, getSelectedInstance, resetStyleOverrides } = useCanvasStore();
  const { getComponentById } = useComponentStore();

  const selectedInstance = getSelectedInstance();
  const component = selectedInstance
    ? getComponentById(selectedInstance.componentId)
    : undefined;

  const groupedProperties = useMemo(() => {
    if (!component) return {} as Record<StyleCategory, StyleProperty[]>;

    return component.styleProperties.reduce(
      (acc, prop) => {
        if (!acc[prop.category]) {
          acc[prop.category] = [];
        }
        acc[prop.category].push(prop);
        return acc;
      },
      {} as Record<StyleCategory, StyleProperty[]>
    );
  }, [component]);

  const handleReset = () => {
    if (selectedInstanceId) {
      resetStyleOverrides(selectedInstanceId);
    }
  };

  const hasOverrides =
    selectedInstance && Object.keys(selectedInstance.styleOverrides).length > 0;

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4 text-slate-400" />
            <h2 className="text-white font-semibold text-sm">样式属性</h2>
          </div>
          {hasOverrides && (
            <button
              onClick={handleReset}
              className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              title="重置所有样式"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
        {component && selectedInstance ? (
          <p className="text-slate-500 text-xs flex items-center gap-1.5">
            <Box className="w-3 h-3" />
            正在编辑 <span className="text-blue-400 font-medium">{component.name}</span>
          </p>
        ) : (
          <p className="text-slate-500 text-xs">选择画布上的组件以编辑样式</p>
        )}
      </div>

      {component && selectedInstance ? (
        <div className="flex-1 overflow-y-auto">
          {categoryOrder.map((category) => (
            <PropertyGroup
              key={category}
              category={category}
              properties={groupedProperties[category] || []}
              styleOverrides={selectedInstance.styleOverrides}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8">
          <div className="w-16 h-16 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-center mb-4">
            <Settings className="w-8 h-8 text-slate-600" />
          </div>
          <p className="text-sm text-center mb-1">没有选中组件</p>
          <p className="text-xs text-slate-600 text-center">
            点击画布上的组件来调整其样式属性
          </p>
        </div>
      )}

      {component && selectedInstance && (
        <div className="p-3 border-t border-slate-700">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">CSS 变量</span>
            <span className="text-slate-400 font-mono">
              {component.cssVariables.length} 个
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {component.cssVariables.slice(0, 6).map((cssVar) => (
              <span
                key={cssVar}
                className="px-2 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-mono"
              >
                {cssVar}
              </span>
            ))}
            {component.cssVariables.length > 6 && (
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-500 text-[10px]">
                +{component.cssVariables.length - 6}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
