import { memo } from 'react';
import type { StyleProperty } from '../../types';

interface SelectInputProps {
  property: StyleProperty;
  value: string;
  onChange: (value: string) => void;
}

export const SelectInput = memo(function SelectInput({
  property,
  value,
  onChange,
}: SelectInputProps) {
  const options = property.options ?? [];

  return (
    <div className="space-y-2">
      <label className="text-slate-300 text-sm block">{property.label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 cursor-pointer appearance-none bg-no-repeat bg-[right_0.5rem_center] pr-8"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundSize: '16px',
        }}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-slate-800">
            {option}
          </option>
        ))}
      </select>
    </div>
  );
});
