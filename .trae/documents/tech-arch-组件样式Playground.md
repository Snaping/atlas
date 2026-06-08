## 1. 架构设计

```mermaid
graph TD
    subgraph "前端应用层"
        A["主工作台 App"]
        B["左侧组件面板"]
        C["中间画布区域"]
        D["右侧样式面板"]
        E["底部代码面板"]
    end
    
    subgraph "核心服务层"
        F["AST 解析服务"]
        G["拖拽交互服务"]
        H["样式状态管理"]
        I["代码生成服务"]
    end
    
    subgraph "数据层"
        J["组件元数据 Store"]
        K["画布实例 Store"]
        L["样式配置 Store"]
    end
    
    subgraph "外部依赖"
        M["@babel/parser"]
        N["@monaco-editor/react"]
        O["react-colorful"]
        P["framer-motion"]
        Q["zustand"]
    end
    
    A --> B & C & D & E
    B --> F
    C --> G
    D --> H
    E --> I
    F & G & H & I --> J & K & L
    F --> M
    E --> N
    D --> O
    C --> P
    J & K & L --> Q
```

## 2. 技术描述

### 2.1 核心技术栈
- **前端框架**：React 18.3 + TypeScript 5.4
- **构建工具**：Vite 5.2
- **样式方案**：TailwindCSS 3.4 + CSS 变量
- **状态管理**：Zustand 4.5（轻量级，适合工具类应用）
- **AST 解析**：@babel/parser 7.24 + @babel/traverse 7.24 + @babel/types 7.24
- **代码编辑器**：@monaco-editor/react 4.6
- **颜色选择器**：react-colorful 5.6（轻量级替代 react-color）
- **动画与拖拽**：framer-motion 11.0
- **图标库**：lucide-react 0.378

### 2.2 目录结构
```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx        # 三栏主布局
│   │   ├── ResizablePanel.tsx   # 可拖拽调整面板
│   │   └── Header.tsx           # 顶部导航栏
│   ├── panel-left/
│   │   ├── ComponentList.tsx    # 组件列表
│   │   ├── ComponentCard.tsx    # 组件卡片（可拖拽）
│   │   └── SourceSelector.tsx   # 源码选择器
│   ├── panel-center/
│   │   ├── Canvas.tsx           # 画布区域
│   │   ├── CanvasItem.tsx       # 画布上的组件实例
│   │   └── DragOverlay.tsx      # 拖拽浮层
│   ├── panel-right/
│   │   ├── StylePanel.tsx       # 样式面板容器
│   │   ├── PropertyGroup.tsx    # 属性分组折叠面板
│   │   ├── SliderInput.tsx      # 滑块输入控件
│   │   ├── ColorPicker.tsx      # 颜色选择器
│   │   └── NumberInput.tsx      # 数值输入控件
│   └── panel-bottom/
│       ├── CodeEditor.tsx       # Monaco Editor 封装
│       ├── CodeTabs.tsx         # 代码格式切换 Tab
│       └── ExportButtons.tsx    # 导出按钮组
├── services/
│   ├── astParser.ts             # AST 解析核心逻辑
│   ├── codeGenerator.ts         # 代码生成服务
│   └── tailwindConverter.ts     # Tailwind 类转换器
├── store/
│   ├── useComponentStore.ts     # 组件元数据 store
│   ├── useCanvasStore.ts        # 画布实例 store
│   └── useStyleStore.ts         # 样式配置 store
├── types/
│   ├── component.ts             # 组件类型定义
│   └── style.ts                 # 样式属性类型定义
├── utils/
│   ├── dragDrop.ts              # 拖拽工具函数
│   └── cssUtils.ts              # CSS 工具函数
├── mock/
│   └── demoComponents.ts        # 演示用组件数据
├── App.tsx
├── main.tsx
└── index.css
```

### 2.3 初始化方式
使用 Vite 官方脚手架初始化 React + TypeScript 项目：
```bash
npm create vite@latest . -- --template react-ts
```

## 3. 路由定义
| 路由 | 页面/组件 | 用途 |
|------|-----------|------|
| `/` | `AppLayout` | 主工作台（唯一页面） |

*注：本应用为单页工具类应用，无多路由需求。*

## 4. 核心类型定义

### 4.1 组件元数据类型
```typescript
// 组件样式属性定义
interface StyleProperty {
  name: string;           // 属性名，如 'backgroundColor'
  cssVar?: string;        // 对应的 CSS 变量名，如 '--bg-color'
  type: 'color' | 'length' | 'number' | 'select';
  defaultValue: string | number;
  min?: number;           // 数值类型的最小值
  max?: number;           // 数值类型的最大值
  unit?: string;          // 单位，如 'px', 'rem'
  options?: string[];     // select 类型的选项
  category: 'colors' | 'spacing' | 'borders' | 'shadows' | 'typography' | 'layout';
}

// 组件 Props 定义
interface ComponentProp {
  name: string;
  type: string;           // 'string', 'number', 'boolean', 'ReactNode'
  required: boolean;
  defaultValue?: any;
  description?: string;
}

// 组件元数据（从 AST 解析得到）
interface ComponentMeta {
  id: string;
  name: string;           // 组件名，如 'Button'
  filePath: string;       // 源文件路径
  props: ComponentProp[];
  styleProperties: StyleProperty[];
  cssVariables: string[]; // 所有使用的 CSS 变量
  sourceCode: string;     // 原始源码
}

// 画布上的组件实例
interface CanvasInstance {
  id: string;
  componentId: string;    // 关联的组件元数据 ID
  position: { x: number; y: number };
  size: { width: number; height: number };
  styleOverrides: Record<string, string | number>;
  propOverrides: Record<string, any>;
  zIndex: number;
}

// 代码导出格式
type ExportFormat = 'react' | 'vue' | 'tailwind';
```

## 5. 核心模块说明

### 5.1 AST 解析模块 (`services/astParser.ts`)
- 使用 `@babel/parser` 解析 TypeScript/JSX 源码为 AST
- 使用 `@babel/traverse` 遍历 AST，提取：
  - 函数组件 / class 组件定义
  - Props 接口定义
  - CSS 变量引用（查找 `var(--xxx)` 模式）
  - 内联样式和 className 中的样式属性
- 支持解析 `.tsx`, `.jsx`, `.ts`, `.js` 文件

### 5.2 拖拽交互模块
- 使用 `framer-motion` 的拖拽功能实现画布拖拽
- 支持从左侧面板拖拽组件到画布
- 支持画布内组件的拖动和位置调整
- 实现吸附对齐功能（可选网格吸附）

### 5.3 代码生成模块 (`services/codeGenerator.ts`)
- 根据当前组件实例和样式覆盖，实时生成代码
- 支持三种输出格式：
  - **React**: 生成带 style prop 的 JSX 组件
  - **Vue**: 生成带 :style 绑定的 Vue 模板
  - **Tailwind**: 将样式属性转换为对应的 Tailwind 类名

### 5.4 状态管理
使用 Zustand 管理三个独立的 store：
- `useComponentStore`: 存储解析得到的组件元数据
- `useCanvasStore`: 存储画布上的组件实例及其位置
- `useStyleStore`: 存储选中组件的样式配置

## 6. 性能优化策略
1. **AST 解析缓存**：已解析的文件缓存结果，避免重复解析
2. **组件懒渲染**：画布组件使用 `React.memo` 避免不必要重渲染
3. **样式批量更新**：使用 `requestAnimationFrame` 批量处理样式变化
4. **代码生成防抖**：代码生成使用 100ms 防抖，避免频繁计算
5. **Monaco Editor 按需加载**：使用 `@monaco-editor/react` 的懒加载特性
