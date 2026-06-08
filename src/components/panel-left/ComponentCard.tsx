import { memo } from 'react';
import { motion } from 'framer-motion';
import { Box } from 'lucide-react';
import type { ComponentMeta } from '../../types';
import { setDragData } from '../../utils';

interface ComponentCardProps {
  component: ComponentMeta;
  index: number;
}

export const ComponentCard = memo(function ComponentCard({
  component,
  index,
}: ComponentCardProps) {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    setDragData(e, {
      type: 'component',
      componentId: component.id,
      componentName: component.name,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      draggable
      onDragStart={handleDragStart as unknown as (event: MouseEvent | TouchEvent | PointerEvent) => void}
      className="group p-3 rounded-lg bg-slate-800/50 border border-slate-700 cursor-grab hover:border-blue-500/50 hover:bg-slate-800 transition-all duration-200 active:cursor-grabbing"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
          <Box className="w-5 h-5 text-blue-400" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-white font-medium text-sm truncate">
            {component.name}
          </h3>
          <p className="text-slate-500 text-xs truncate">
            {component.styleProperties.length} 样式属性
          </p>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        {component.cssVariables.slice(0, 3).map((cssVar) => (
          <span
            key={cssVar}
            className="px-2 py-0.5 rounded bg-slate-700/50 text-slate-400 text-[10px] font-mono"
          >
            {cssVar}
          </span>
        ))}
        {component.cssVariables.length > 3 && (
          <span className="px-2 py-0.5 rounded bg-slate-700/50 text-slate-500 text-[10px]">
            +{component.cssVariables.length - 3}
          </span>
        )}
      </div>
    </motion.div>
  );
});
