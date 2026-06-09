import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Move, Grid3X3, Magnet } from 'lucide-react';
import { useCanvasStore, useComponentStore } from '../../store';
import { getDragData, getDropPosition, snapPositionToGrid } from '../../utils';
import { CanvasItem } from './CanvasItem';

export const Canvas = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const { instances, selectedInstanceId, selectInstance, addInstance, clearCanvas } =
    useCanvasStore();
  const { getComponentById } = useComponentStore();
  const [isDragOver, setIsDragOver] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const data = getDragData(e);
    if (!data || data.type !== 'component') return;

    const component = getComponentById(data.componentId);
    if (!component) return;

    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;

    let position = getDropPosition(e, canvasRect, canvasRef.current ?? undefined);
    if (snapToGrid) {
      position = snapPositionToGrid(position, 20);
    }

    const defaultWidth = component.styleProperties.find((p) => p.name === 'width')?.defaultValue;
    const defaultHeight = component.styleProperties.find((p) => p.name === 'height')?.defaultValue;

    const instanceId = addInstance(data.componentId, position);
    const instance = useCanvasStore.getState().instances.find((i) => i.id === instanceId);

    if (instance) {
      if (typeof defaultWidth === 'number') {
        useCanvasStore.getState().updateInstanceSize(instanceId, {
          ...instance.size,
          width: defaultWidth,
        });
      }
      if (typeof defaultHeight === 'number') {
        useCanvasStore.getState().updateInstanceSize(instanceId, {
          ...instance.size,
          height: defaultHeight,
        });
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current) {
      selectInstance(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Delete' && selectedInstanceId) {
      useCanvasStore.getState().removeInstance(selectedInstanceId);
    }
  };

  return (
    <div
      ref={canvasRef}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleCanvasClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className={`w-full h-full relative overflow-auto ${
        isDragOver ? 'bg-blue-500/5' : 'bg-slate-950'
      } transition-colors`}
      style={{
        backgroundImage: showGrid
          ? `
            linear-gradient(to right, rgba(71, 85, 105, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(71, 85, 105, 0.15) 1px, transparent 1px)
          `
          : 'none',
        backgroundSize: snapToGrid ? '20px 20px' : '40px 40px',
      }}
    >
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <button
          onClick={() => setShowGrid(!showGrid)}
          className={`p-2 rounded-lg border transition-colors ${
            showGrid
              ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
          }`}
          title="显示网格"
        >
          <Grid3X3 className="w-4 h-4" />
        </button>
        <button
          onClick={() => setSnapToGrid(!snapToGrid)}
          className={`p-2 rounded-lg border transition-colors ${
            snapToGrid
              ? 'bg-blue-500/20 border-blue-500/50 text-blue-400'
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
          }`}
          title="吸附网格"
        >
          <Magnet className="w-4 h-4" />
        </button>
        <button
          onClick={clearCanvas}
          className="p-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/50 transition-colors"
          title="清空画布"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <AnimatePresence>
        {instances.map((instance) => (
          <CanvasItem
            key={instance.id}
            instance={instance}
            isSelected={instance.id === selectedInstanceId}
            snapToGridEnabled={snapToGrid}
          />
        ))}
      </AnimatePresence>

      {instances.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-slate-700 flex items-center justify-center mb-4">
            <Move className="w-10 h-10 text-slate-600" />
          </div>
          <p className="text-slate-500 text-sm mb-1">拖拽组件到此处</p>
          <p className="text-slate-600 text-xs">从左侧组件库拖拽组件开始设计</p>
        </motion.div>
      )}

      {isDragOver && (
        <div className="absolute inset-0 border-2 border-dashed border-blue-500/50 bg-blue-500/5 pointer-events-none flex items-center justify-center">
          <p className="text-blue-400 font-medium">释放以添加组件</p>
        </div>
      )}
    </div>
  );
};
