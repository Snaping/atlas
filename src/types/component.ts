import type { StyleProperty, StyleOverride } from './style';

export interface ComponentProp {
  name: string;
  type: string;
  required: boolean;
  defaultValue?: unknown;
  description?: string;
}

export interface ComponentMeta {
  id: string;
  name: string;
  filePath: string;
  props: ComponentProp[];
  styleProperties: StyleProperty[];
  cssVariables: string[];
  sourceCode: string;
  preview?: React.ReactNode;
}

export interface CanvasInstance {
  id: string;
  componentId: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  styleOverrides: StyleOverride;
  propOverrides: Record<string, unknown>;
  zIndex: number;
}

export type ExportFormat = 'react' | 'vue' | 'tailwind';

export interface GeneratedCode {
  react: string;
  vue: string;
  tailwind: string;
}
