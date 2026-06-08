import { memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { StyleProperty, StyleCategory, StyleOverride } from '../../types';
import { categoryLabels } from '../../types';
import { useStyleStore, useCanvasStore } from '../../store';
import { SliderInput } from './SliderInput';
import { ColorPicker } from './ColorPicker';
import { SelectInput } from './SelectInput';

interface PropertyGroupProps {
  category: StyleCategory;
  properties: StyleProperty[];
  styleOverrides: StyleOverride;
}

export const PropertyGroup = memo(function PropertyGroup({
  category,
  properties,
  styleOverrides,
}: PropertyGroupProps) {
  const { expandedCategories, toggleCategory } = useStyleStore();
  const { selectedInstanceId, updateStyleOverride } = useCanvasStore();
  const isExpanded = expandedCategories.includes(category);

  if (properties.length === 0) return null;

  const handlePropertyChange = (propertyName: string, value: string | number) => {
    if (selectedInstanceId) {
      updateStyleOverride(selectedInstanceId, propertyName, value);
    }
  };

  const getPropertyValue = (property: StyleProperty): string | number => {
    const override = styleOverrides[property.name];
    const value = override !== undefined ? override : property.defaultValue;
    
    if (property.type === 'color' || property.type === 'select') {
      return String(value ?? '');
    }
    
    const numValue = Number(value);
    if (isNaN(numValue)) {
      return property.min ?? 0;
    }
    return numValue;
  };

  const renderPropertyInput = (property: StyleProperty) => {
    const value = getPropertyValue(property);

    if (property.type === 'color') {
      return (
        <ColorPicker
          key={property.name}
          property={property}
          value={String(value)}
          onChange={(v) => handlePropertyChange(property.name, v)}
        />
      );
    }

    if (property.type === 'select') {
      return (
        <SelectInput
          key={property.name}
          property={property}
          value={String(value)}
          onChange={(v) => handlePropertyChange(property.name, v)}
        />
      );
    }

    return (
      <SliderInput
        key={property.name}
        property={property}
        value={Number(value)}
        onChange={(v) => handlePropertyChange(property.name, v)}
      />
    );
  };

  return (
    <div className="border-b border-slate-700/50 last:border-b-0">
      <button
        onClick={() => toggleCategory(category)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
      >
        <span className="text-white font-medium text-sm">
          {categoryLabels[category]}
        </span>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4">
              {properties.map(renderPropertyInput)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
