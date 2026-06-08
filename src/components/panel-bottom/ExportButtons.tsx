import { memo, useState } from 'react';
import { Copy, Download, Check, FileCode } from 'lucide-react';
import type { ExportFormat } from '../../types';
import { copyToClipboard, downloadFile } from '../../services';

interface ExportButtonsProps {
  code: string;
  componentName: string;
  format: ExportFormat;
}

export const ExportButtons = memo(function ExportButtons({
  code,
  componentName,
  format,
}: ExportButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const extensions: Record<ExportFormat, string> = {
      react: 'tsx',
      vue: 'vue',
      tailwind: 'tsx',
    };
    const filename = `Styled${componentName || 'Component'}.${extensions[format]}`;
    downloadFile(code, filename);
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-slate-300 text-sm hover:text-white hover:bg-slate-700 hover:border-slate-500 transition-all group"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-green-400" />
            <span className="text-green-400">已复制</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>复制</span>
          </>
        )}
      </button>
      <button
        onClick={handleDownload}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium hover:from-blue-600 hover:to-purple-600 transition-all hover:shadow-lg hover:shadow-blue-500/20"
      >
        <Download className="w-4 h-4" />
        <span>导出</span>
      </button>
    </div>
  );
});
