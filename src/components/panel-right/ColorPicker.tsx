import { memo, useState, useRef, useEffect } from 'react';
import { HexColorPicker } from 'react-colorful';
import type { StyleProperty } from '../../types';

interface ColorPickerProps {
  property: StyleProperty;
  value: string;
  onChange: (value: string) => void;
}

const presetColors = [
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#10b981', '#14b8a6', '#06b6d4', '#0ea5e9',
  '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#000000', '#ffffff', '#6b7280',
];

export const ColorPicker = memo(function ColorPicker({
  property,
  value,
  onChange,
}: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value;
    if (!newValue.startsWith('#')) {
      newValue = '#' + newValue;
    }
    if (/^#[0-9A-Fa-f]{6}$/.test(newValue) || /^#[0-9A-Fa-f]{3}$/.test(newValue)) {
      onChange(newValue);
    }
  };

  return (
    <div className="space-y-2">
      <label className="text-slate-300 text-sm block">{property.label}</label>
      <div className="flex items-center gap-2">
        <div ref={pickerRef} className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded-lg border-2 border-slate-600 hover:border-slate-500 transition-colors shadow-lg"
            style={{ backgroundColor: value }}
          />
          {isOpen && (
            <div className="absolute top-12 right-0 z-50 p-3 bg-slate-800 rounded-xl border border-slate-600 shadow-2xl">
              <HexColorPicker color={value} onChange={onChange} />
              <div className="mt-3 grid grid-cols-10 gap-1">
                {presetColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => onChange(color)}
                    className="w-5 h-5 rounded-md border border-slate-600 hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={handleInputChange}
          className="flex-1 px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm font-mono uppercase focus:outline-none focus:border-blue-500"
          maxLength={7}
        />
      </div>
      {property.cssVar && (
        <p className="text-[11px] text-slate-500 font-mono">{property.cssVar}</p>
      )}
    </div>
  );
});
