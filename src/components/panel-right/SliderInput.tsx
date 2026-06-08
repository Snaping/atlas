import { memo } from 'react';
import type { StyleProperty } from '../../types';
import { formatValueWithUnit } from '../../utils';

interface SliderInputProps {
  property: StyleProperty;
  value: number;
  onChange: (value: number) => void;
}

export const SliderInput = memo(function SliderInput({
  property,
  value,
  onChange,
}: SliderInputProps) {
  const min = property.min ?? 0;
  const max = property.max ?? 100;
  const step = property.type === 'number' ? 0.1 : 1;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    if (!isNaN(newValue) && newValue >= min && newValue <= max) {
      onChange(newValue);
    }
  };

  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-slate-300 text-sm">{property.label}</label>
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={value}
            onChange={handleInputChange}
            min={min}
            max={max}
            step={step}
            className="w-16 px-2 py-1 bg-slate-800 border border-slate-600 rounded text-right text-white text-sm focus:outline-none focus:border-blue-500"
          />
          {property.unit && (
            <span className="text-slate-500 text-xs w-6">{property.unit}</span>
          )}
        </div>
      </div>
      <div className="relative">
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 pointer-events-none"
          style={{ width: `${percentage}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="relative w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-4
            [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-white
            [&::-webkit-slider-thumb]:shadow-lg
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:w-4
            [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-white
            [&::-moz-range-thumb]:border-0
            [&::-moz-range-thumb]:shadow-lg
            [&::-moz-range-thumb]:cursor-pointer"
        />
      </div>
      <div className="flex justify-between text-[10px] text-slate-600">
        <span>{formatValueWithUnit(min, property.unit)}</span>
        <span>{formatValueWithUnit(max, property.unit)}</span>
      </div>
    </div>
  );
});
