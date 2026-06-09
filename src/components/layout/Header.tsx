import { useState } from 'react';
import { Layers, Github, Settings, HelpCircle, X, ExternalLink } from 'lucide-react';

export const Header = () => {
  const [showHelp, setShowHelp] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const handleGithubClick = () => {
    window.open('https://github.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="h-14 bg-slate-900 border-b border-slate-700 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-base tracking-tight">
            Component Playground
          </h1>
          <p className="text-slate-400 text-xs">Visual Component Style Editor</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={handleGithubClick}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="GitHub 仓库"
        >
          <Github className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowHelp(true)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="帮助"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => setShowSettings(true)}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="设置"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Help Modal */}
      {showHelp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-[480px] max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-white font-semibold text-base flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-blue-400" />
                使用帮助
              </h2>
              <button
                onClick={() => setShowHelp(false)}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-sm">
              <div>
                <h3 className="text-white font-medium mb-1.5">添加组件</h3>
                <p className="text-slate-400 leading-relaxed">
                  从左侧组件库拖拽组件到中央画板区域即可添加组件实例。
                </p>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1.5">编辑样式</h3>
                <p className="text-slate-400 leading-relaxed">
                  点击画板上的组件选中它，然后在右侧样式面板中调整颜色、间距、边框、阴影等属性。所有更改会实时预览。
                </p>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1.5">调整大小</h3>
                <p className="text-slate-400 leading-relaxed">
                  选中组件后，拖拽四边或四角的蓝色手柄可以调整组件尺寸。
                </p>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1.5">吸附网格</h3>
                <p className="text-slate-400 leading-relaxed">
                  点击画板右上角的磁铁图标开启/关闭网格吸附，开启后组件会自动对齐到 20px 网格。
                </p>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1.5">导出代码</h3>
                <p className="text-slate-400 leading-relaxed">
                  底部代码面板实时生成 React、Vue 或 Tailwind 代码。支持复制和下载功能。
                </p>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1.5">快捷键</h3>
                <p className="text-slate-400 leading-relaxed">
                  <kbd className="px-1.5 py-0.5 bg-slate-700 rounded text-xs text-slate-300 font-mono">Delete</kbd> 删除选中的组件
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setShowSettings(false)}
        >
          <div
            className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-[400px]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-700">
              <h2 className="text-white font-semibold text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-400" />
                设置
              </h2>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-medium">网格大小</p>
                  <p className="text-slate-500 text-xs">画板网格的吸附间距</p>
                </div>
                <span className="text-slate-300 text-sm font-mono bg-slate-700 px-2.5 py-1 rounded">
                  20px
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-medium">默认导出格式</p>
                  <p className="text-slate-500 text-xs">代码面板的默认显示格式</p>
                </div>
                <span className="text-slate-300 text-sm font-mono bg-slate-700 px-2.5 py-1 rounded">
                  React
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-medium">版本</p>
                  <p className="text-slate-500 text-xs">当前应用版本</p>
                </div>
                <span className="text-slate-300 text-sm font-mono bg-slate-700 px-2.5 py-1 rounded">
                  1.0.0
                </span>
              </div>
              <div className="pt-2 border-t border-slate-700">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  查看项目源码
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
