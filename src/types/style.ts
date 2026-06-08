export type StyleCategory = 'colors' | 'spacing' | 'borders' | 'shadows' | 'typography' | 'layout';

export type PropertyType = 'color' | 'length' | 'number' | 'select';

export interface StyleProperty {
  name: string;
  cssVar?: string;
  type: PropertyType;
  defaultValue: string | number;
  min?: number;
  max?: number;
  unit?: string;
  options?: string[];
  category: StyleCategory;
  label: string;
}

export interface StyleOverride {
  [propertyName: string]: string | number;
}

export const categoryLabels: Record<StyleCategory, string> = {
  colors: '颜色',
  spacing: '间距',
  borders: '边框',
  shadows: '阴影',
  typography: '排版',
  layout: '布局',
};

export const categoryOrder: StyleCategory[] = [
  'colors',
  'spacing',
  'borders',
  'shadows',
  'typography',
  'layout',
];
