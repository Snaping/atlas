import { memo, useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Copy } from 'lucide-react';
import type { CanvasInstance } from '../../types';
import { useCanvasStore, useComponentStore } from '../../store';
import { ComponentPreview } from './ComponentPreview';
import { snapToGrid as snapValue } from '../../utils';

interface CanvasItemProps {
  instance: CanvasInstance;
  isSelected: boolean;
  snapToGrid?: boolean;
}

type ResizeDirection = 'nw' | 'ne' | 'sw' | 'se' | 'n' | 's' | 'e' | 'w';

const MIN_WIDTH = 40;
const MIN_HEIGHT = 30;

export const CanvasItem = memo(function CanvasItem({
  instance,
  isSelected,
  snapToGrid = false,
}: CanvasItemProps) {
  const component = useComponentStore((state) =>
    state.getComponentById(instance.componentId)
  );
  const { selectInstance, removeInstance, updateInstancePosition, updateInstanceSize, bringToFront, addInstance } =
    useCanvasStore();
  const itemRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);

  const applySnap = useCallback(
    (val: number) => (snapToGrid ? snapValue(val, 20) : val),
    [snapToGrid]
  );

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
    let newX = Math.max(0, Math.min(info.point.x - canvasRect.left, canvasRect.width - instance.size.width));
    let newY = Math.max(0, Math.min(info.point.y - canvasRect.top, canvasRect.height - instance.size.height));

    newX = applySnap(newX);
    newY = applySnap(newY);

    updateInstancePosition(instance.id, { x: newX, y: newY });
  };

  const handleResizeStart = (e: React.PointerEvent, direction: ResizeDirection) => {
    e.stopPropagation();
    e.preventDefault();
    setIsResizing(true);

    const startX = e.clientX;
    const startY = e.clientY;
    const startPos = { ...instance.position };
    const startSize = { ...instance.size };

    const onPointerMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;

      let newX = startPos.x;
      let newY = startPos.y;
      let newW = startSize.width;
      let newH = startSize.height;

      if (direction.includes('e')) {
        newW = Math.max(MIN_WIDTH, startSize.width + dx);
      }
      if (direction.includes('w')) {
        const maxDx = startSize.width - MIN_WIDTH;
        const clampedDx = Math.min(dx, maxDx);
        newX = startPos.x + clampedDx;
        newW = startSize.width - clampedDx;
      }
      if (direction.includes('s')) {
        newH = Math.max(MIN_HEIGHT, startSize.height + dy);
      }
      if (direction === 'n' || direction === 'nw' || direction === 'ne') {
        const maxDy = startSize.height - MIN_HEIGHT;
        const clampedDy = Math.min(dy, maxDy);
        newY = startPos.y + clampedDy;
        newH = startSize.height - clampedDy;
      }

      newX = applySnap(newX);
      newY = applySnap(newY);
      newW = applySnap(newW);
      newH = applySnap(newH);

      updateInstancePosition(instance.id, { x: newX, y: newY });
      updateInstanceSize(instance.id, { width: newW, height: newH });
    };

    const onPointerUp = () => {
      setIsResizing(false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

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
        cursor: isSelected ? (isResizing ? 'default' : 'move') : 'pointer',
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
            className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-nw-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'nw')}
          />
          <div
            className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-ne-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'ne')}
          />
          <div
            className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-sw-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'sw')}
          />
          <div
            className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-slate-900 cursor-se-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'se')}
          />
          {/* Edge handles */}
          <div
            className="absolute -top-1 left-3 right-3 h-2 cursor-n-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'n')}
          />
          <div
            className="absolute -bottom-1 left-3 right-3 h-2 cursor-s-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 's')}
          />
          <div
            className="absolute top-3 bottom-3 -left-1 w-2 cursor-w-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'w')}
          />
          <div
            className="absolute top-3 bottom-3 -right-1 w-2 cursor-e-resize z-10"
            onPointerDown={(e) => handleResizeStart(e, 'e')}
          />
        </>
      )}
    </motion.div>
  );
});
