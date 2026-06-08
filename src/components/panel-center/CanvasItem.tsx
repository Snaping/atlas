import { memo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Copy } from 'lucide-react';
import type { CanvasInstance, ComponentMeta } from '../../types';
import { useCanvasStore, useComponentStore } from '../../store';
import { ComponentPreview } from './ComponentPreview';

interface CanvasItemProps {
  instance: CanvasInstance;
  isSelected: boolean;
}

export const CanvasItem = memo(function CanvasItem({
  instance,
  isSelected,
}: CanvasItemProps) {
  const component = useComponentStore((state) =>
    state.getComponentById(instance.componentId)
  );
  const { selectInstance, removeInstance, updateInstancePosition, bringToFront, addInstance } =
    useCanvasStore();
  const itemRef = useRef<HTMLDivElement>(null);

  if (!component) return null;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectInstance(instance.id);
    bringToFront(instance.id);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeInstance(instance.id);
  };

  const handleDuplicate = (e: React.MouseEvent) => {
    e.stopPropagation();
    addInstance(instance.componentId, {
      x: instance.position.x + 20,
      y: instance.position.y + 20,
    });
  };

  const handleDragEnd = (_: unknown, info: { point: { x: number; y: number } }) => {
    const canvas = itemRef.current?.parentElement;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    const newX = Math.max(0, Math.min(info.point.x - canvasRect.left, canvasRect.width - instance.size.width));
    const newY = Math.max(0, Math.min(info.point.y - canvasRect.top, canvasRect.height - instance.size.height));

    updateInstancePosition(instance.id, { x: newX, y: newY });
  };

  return (
    <motion.div
      ref={itemRef}
      drag
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.9, opacity: 0 }}
      transition={{ duration: 0.15 }}
      style={{
        position: 'absolute',
        left: instance.position.x,
        top: instance.position.y,
        width: instance.size.width,
        height: instance.size.height,
        zIndex: instance.zIndex,
        cursor: isSelected ? 'move' : 'pointer',
      }}
      className={`group rounded-lg ${
        isSelected
          ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-900'
          : 'hover:ring-2 hover:ring-blue-500/50 hover:ring-offset-2 hover:ring-offset-slate-900'
      } transition-shadow`}
    >
      <ComponentPreview
        component={component}
        styleOverrides={instance.styleOverrides}
      />

      {isSelected && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleDuplicate}
            className="p-1.5 bg-slate-800 border border-slate-600 rounded-md text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
            title="复制"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 bg-slate-800 border border-slate-600 rounded-md text-red-400 hover:text-red-300 hover:bg-red-900/30 transition-colors"
            title="删除"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {isSelected && (
        <>
          <div className="absolute -top-1 -left-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-nw-resize" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-ne-resize" />
          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-sw-resize" />
          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-se-resize" />
        </>
      )}
    </motion.div>
  );
});
