import { memo } from 'react';
import type { ExportFormat } from '../../types';

interface CodeTabsProps {
  activeFormat: ExportFormat;
  onChange: (format: ExportFormat) => void;
}

const tabs: { id: ExportFormat; label: string }[] = [
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'tailwind', label: 'Tailwind' },
];

export const CodeTabs = memo(function CodeTabs({
  activeFormat,
  onChange,
}: CodeTabsProps) {
  return (
    <div className="flex gap-1 p-1 bg-slate-800/50 rounded-lg">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
            activeFormat === tab.id
              ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
});
