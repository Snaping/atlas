import { memo, useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Copy } from 'lucide-react';
import type { CanvasInstance } from '../../types';
import { useCanvasStore, useComponentStore } from '../../store';
import { snapToGrid as snapToGridFn } from '../../utils';
import { ComponentPreview } from './ComponentPreview';

interface CanvasItemProps {
  instance: CanvasInstance;
  isSelected: boolean;
  snapToGridEnabled?: boolean;
}

type ResizeDirection = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export const CanvasItem = memo(function CanvasItem({
  instance,
  isSelected,
  snapToGridEnabled = false,
}: CanvasItemProps) {
  const component = useComponentStore((state) =>
    state.getComponentById(instance.componentId)
  );
  const {
    selectInstance,
    removeInstance,
    updateInstancePosition,
    updateInstanceSize,
    bringToFront,
    addInstance,
  } = useCanvasStore();
  const itemRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);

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
    if (isResizing) return;
    const canvas = itemRef.current?.parentElement;
    if (!canvas) return;

    const canvasRect = canvas.getBoundingClientRect();
    const scrollLeft = canvas.scrollLeft;
    const scrollTop = canvas.scrollTop;
    let newX = Math.max(0, info.point.x - canvasRect.left + scrollLeft);
    let newY = Math.max(0, info.point.y - canvasRect.top + scrollTop);

    if (snapToGridEnabled) {
      newX = snapToGridFn(newX, 20);
      newY = snapToGridFn(newY, 20);
    }

    newX = Math.min(newX, Math.max(0, canvas.scrollWidth - instance.size.width));
    newY = Math.min(newY, Math.max(0, canvas.scrollHeight - instance.size.height));

    updateInstancePosition(instance.id, { x: newX, y: newY });
  };

  const handleResizeStart = useCallback(
    (direction: ResizeDirection) => (e: React.MouseEvent) => {
      e.stopPropagation();
      e.preventDefault();
      setIsResizing(true);

      const startX = e.clientX;
      const startY = e.clientY;
      const startWidth = instance.size.width;
      const startHeight = instance.size.height;
      const startPosX = instance.position.x;
      const startPosY = instance.position.y;
      const minSize = 40;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        let dx = moveEvent.clientX - startX;
        let dy = moveEvent.clientY - startY;

        if (snapToGridEnabled) {
          dx = snapToGridFn(dx, 20);
          dy = snapToGridFn(dy, 20);
        }

        let newWidth = startWidth;
        let newHeight = startHeight;
        let newX = startPosX;
        let newY = startPosY;

        if (direction.includes('right')) {
          newWidth = Math.max(minSize, startWidth + dx);
        }
        if (direction.includes('left')) {
          const w = Math.max(minSize, startWidth - dx);
          newX = startPosX + (startWidth - w);
          newWidth = w;
        }
        if (direction.includes('bottom')) {
          newHeight = Math.max(minSize, startHeight + dy);
        }
        if (direction.includes('top')) {
          const h = Math.max(minSize, startHeight - dy);
          newY = startPosY + (startHeight - h);
          newHeight = h;
        }

        // Pure edge directions
        if (direction === 'left') {
          const w = Math.max(minSize, startWidth - dx);
          newX = startPosX + (startWidth - w);
          newWidth = w;
        } else if (direction === 'right') {
          newWidth = Math.max(minSize, startWidth + dx);
        } else if (direction === 'top') {
          const h = Math.max(minSize, startHeight - dy);
          newY = startPosY + (startHeight - h);
          newHeight = h;
        } else if (direction === 'bottom') {
          newHeight = Math.max(minSize, startHeight + dy);
        }

        updateInstanceSize(instance.id, { width: newWidth, height: newHeight });
        updateInstancePosition(instance.id, { x: newX, y: newY });
      };

      const handleMouseUp = () => {
        setIsResizing(false);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [instance.id, instance.size, instance.position, snapToGridEnabled, updateInstanceSize, updateInstancePosition]
  );

  return (
    <motion.div
      ref={itemRef}
      drag={!isResizing}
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
          {/* Corner handles */}
          <div
            onMouseDown={handleResizeStart('top-left')}
            className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-nwse-resize z-10"
          />
          <div
            onMouseDown={handleResizeStart('top-right')}
            className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-nesw-resize z-10"
          />
          <div
            onMouseDown={handleResizeStart('bottom-left')}
            className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-nesw-resize z-10"
          />
          <div
            onMouseDown={handleResizeStart('bottom-right')}
            className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-nwse-resize z-10"
          />
          {/* Edge handles */}
          <div
            onMouseDown={handleResizeStart('top')}
            className="absolute -top-1 left-3 right-3 h-2 cursor-n-resize z-10"
            style={{ touchAction: 'none' }}
          />
          <div
            onMouseDown={handleResizeStart('bottom')}
            className="absolute -bottom-1 left-3 right-3 h-2 cursor-s-resize z-10"
            style={{ touchAction: 'none' }}
          />
          <div
            onMouseDown={handleResizeStart('left')}
            className="absolute top-3 -left-1 bottom-3 w-2 cursor-w-resize z-10"
            style={{ touchAction: 'none' }}
          />
          <div
            onMouseDown={handleResizeStart('right')}
            className="absolute top-3 -right-1 bottom-3 w-2 cursor-e-resize z-10"
            style={{ touchAction: 'none' }}
          />
        </>
      )}
    </motion.div>
  );
});
