import { useState } from 'react';
import { Layers, Github, Settings, HelpCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../hooks/useTheme';

export const Header = () => {
  const [showHelp, setShowHelp] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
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
            onClick={() => window.open('https://github.com', '_blank', 'noopener,noreferrer')}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="GitHub"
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
      </header>

      {/* Help Modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-[480px] max-h-[80vh] overflow-auto"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
                <h2 className="text-white font-semibold text-lg">使用帮助</h2>
                <button
                  onClick={() => setShowHelp(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-5 py-4 space-y-4 text-sm text-slate-300">
                <div>
                  <h3 className="text-white font-medium mb-1">1. 添加组件</h3>
                  <p>从左侧组件库拖拽组件到中央画布区域。</p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">2. 调整样式</h3>
                  <p>选中画布上的组件，在右侧面板调整颜色、间距、边框、阴影等样式属性。</p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">3. 调整大小</h3>
                  <p>选中组件后，拖拽边框或四角的蓝色控制点来改变组件大小。</p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">4. 查看代码</h3>
                  <p>在底部代码面板中查看生成的 React / Vue / Tailwind 代码，支持复制和下载。</p>
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">5. 快捷操作</h3>
                  <p>Delete 键删除选中组件；画布右上角可切换网格显示和吸附功能。</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl w-[400px]"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
                <h2 className="text-white font-semibold text-lg">设置</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-5 py-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white text-sm font-medium">主题模式</div>
                    <div className="text-slate-400 text-xs mt-0.5">切换明暗主题</div>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className={`relative w-11 h-6 rounded-full transition-colors ${
                      theme === 'dark' ? 'bg-blue-500' : 'bg-slate-600'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                        theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
                <div className="border-t border-slate-700 pt-4">
                  <div className="text-slate-400 text-xs">
                    Component Playground v1.0.0
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
