import { motion } from 'framer-motion';
import { Header } from './Header';
import { ComponentList } from '../panel-left/ComponentList';
import { Canvas } from '../panel-center/Canvas';
import { StylePanel } from '../panel-right/StylePanel';
import { CodeEditor } from '../panel-bottom/CodeEditor';

export const AppLayout = () => {
  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 overflow-hidden">
      <Header />
      <div className="flex-1 flex overflow-hidden">
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="w-72 bg-slate-900 border-r border-slate-700 flex flex-col shrink-0"
        >
          <ComponentList />
        </motion.aside>

        <div className="flex-1 flex flex-col min-w-0">
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="flex-1 relative overflow-hidden"
          >
            <Canvas />
          </motion.main>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="h-64 border-t border-slate-700 bg-slate-900 shrink-0"
          >
            <CodeEditor />
          </motion.div>
        </div>

        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="w-80 bg-slate-900 border-l border-slate-700 flex flex-col shrink-0 overflow-hidden"
        >
          <StylePanel />
        </motion.aside>
      </div>
    </div>
  );
};
