import parser from '@babel/parser';
import traverse from '@babel/traverse';
import * as t from '@babel/types';
import type { ComponentMeta, ComponentProp, StyleProperty } from '../types';

const extractCssVariables = (code: string): string[] => {
  const cssVarRegex = /var\(--([a-zA-Z0-9-]+)\)/g;
  const variables = new Set<string>();
  let match;

  while ((match = cssVarRegex.exec(code)) !== null) {
    variables.add(`--${match[1]}`);
  }

  return Array.from(variables);
};

const parseTypeAnnotation = (typeAnnotation: t.TSType | undefined): string => {
  if (!typeAnnotation) return 'unknown';

  if (t.isTSStringKeyword(typeAnnotation)) return 'string';
  if (t.isTSNumberKeyword(typeAnnotation)) return 'number';
  if (t.isTSBooleanKeyword(typeAnnotation)) return 'boolean';
  if (t.isTSTypeReference(typeAnnotation) && t.isIdentifier(typeAnnotation.typeName)) {
    return typeAnnotation.typeName.name;
  }
  if (t.isTSUnionType(typeAnnotation)) {
    return typeAnnotation.types.map((t) => parseTypeAnnotation(t)).join(' | ');
  }

  return 'unknown';
};

const extractPropsFromInterface = (
  node: t.TSInterfaceDeclaration | t.TSTypeLiteral
): ComponentProp[] => {
  const props: ComponentProp[] = [];
  const members = t.isTSInterfaceDeclaration(node) ? node.body.body : node.members;

  for (const member of members) {
    if (t.isTSPropertySignature(member) && t.isIdentifier(member.key)) {
      const propName = member.key.name;
      const typeAnnotation = member.typeAnnotation?.typeAnnotation;
      const propType = parseTypeAnnotation(typeAnnotation);
      const required = !member.optional;

      props.push({
        name: propName,
        type: propType,
        required,
        defaultValue: undefined,
      });
    }
  }

  return props;
};

const inferStyleProperties = (
  componentName: string,
  cssVariables: string[]
): StyleProperty[] => {
  const properties: StyleProperty[] = [];
  const lowerName = componentName.toLowerCase();

  const baseColors: StyleProperty[] = [
    {
      name: 'backgroundColor',
      cssVar: '--bg-color',
      type: 'color',
      defaultValue: '#3b82f6',
      category: 'colors',
      label: '背景颜色',
    },
    {
      name: 'color',
      cssVar: '--text-color',
      type: 'color',
      defaultValue: '#ffffff',
      category: 'colors',
      label: '文字颜色',
    },
  ];

  if (lowerName.includes('button') || lowerName.includes('card') || lowerName.includes('badge')) {
    baseColors.push({
      name: 'borderColor',
      cssVar: '--border-color',
      type: 'color',
      defaultValue: 'transparent',
      category: 'colors',
      label: '边框颜色',
    });
  }

  if (lowerName.includes('button') || lowerName.includes('input') || lowerName.includes('card')) {
    baseColors.push({
      name: 'hoverBackgroundColor',
      cssVar: '--hover-bg-color',
      type: 'color',
      defaultValue: '#2563eb',
      category: 'colors',
      label: '悬停背景色',
    });
  }

  properties.push(...baseColors);

  const spacingProps: StyleProperty[] = [
    {
      name: 'padding',
      cssVar: '--padding',
      type: 'length',
      defaultValue: 12,
      min: 0,
      max: 64,
      unit: 'px',
      category: 'spacing',
      label: '内边距',
    },
    {
      name: 'paddingX',
      cssVar: '--padding-x',
      type: 'length',
      defaultValue: 16,
      min: 0,
      max: 64,
      unit: 'px',
      category: 'spacing',
      label: '水平内边距',
    },
    {
      name: 'paddingY',
      cssVar: '--padding-y',
      type: 'length',
      defaultValue: 8,
      min: 0,
      max: 64,
      unit: 'px',
      category: 'spacing',
      label: '垂直内边距',
    },
    {
      name: 'margin',
      cssVar: '--margin',
      type: 'length',
      defaultValue: 0,
      min: 0,
      max: 64,
      unit: 'px',
      category: 'spacing',
      label: '外边距',
    },
  ];

  properties.push(...spacingProps);

  const borderProps: StyleProperty[] = [
    {
      name: 'borderRadius',
      cssVar: '--radius',
      type: 'length',
      defaultValue: 8,
      min: 0,
      max: 48,
      unit: 'px',
      category: 'borders',
      label: '圆角',
    },
    {
      name: 'borderWidth',
      cssVar: '--border-width',
      type: 'length',
      defaultValue: 1,
      min: 0,
      max: 12,
      unit: 'px',
      category: 'borders',
      label: '边框宽度',
    },
  ];

  if (lowerName.includes('card') || lowerName.includes('modal') || lowerName.includes('button')) {
    properties.push(...borderProps);
  }

  if (lowerName.includes('card') || lowerName.includes('modal') || lowerName.includes('popover')) {
    properties.push({
      name: 'boxShadow',
      cssVar: '--shadow',
      type: 'select',
      defaultValue: 'sm',
      options: ['none', 'sm', 'md', 'lg', 'xl', '2xl'],
      category: 'shadows',
      label: '阴影',
    });
  }

  if (lowerName.includes('text') || lowerName.includes('heading') || lowerName.includes('title')) {
    properties.push(
      {
        name: 'fontSize',
        cssVar: '--font-size',
        type: 'length',
        defaultValue: 16,
        min: 10,
        max: 72,
        unit: 'px',
        category: 'typography',
        label: '字体大小',
      },
      {
        name: 'fontWeight',
        cssVar: '--font-weight',
        type: 'select',
        defaultValue: '400',
        options: ['300', '400', '500', '600', '700', '800'],
        category: 'typography',
        label: '字体粗细',
      },
      {
        name: 'lineHeight',
        cssVar: '--line-height',
        type: 'number',
        defaultValue: 1.5,
        min: 1,
        max: 3,
        category: 'typography',
        label: '行高',
      }
    );
  }

  properties.push(
    {
      name: 'width',
      cssVar: '--width',
      type: 'length',
      defaultValue: 280,
      min: 50,
      max: 800,
      unit: 'px',
      category: 'layout',
      label: '宽度',
    },
    {
      name: 'height',
      cssVar: '--height',
      type: 'length',
      defaultValue: 'auto',
      min: 30,
      max: 600,
      unit: 'px',
      category: 'layout',
      label: '高度',
    }
  );

  cssVariables.forEach((cssVar) => {
    const existing = properties.find((p) => p.cssVar === cssVar);
    if (!existing) {
      const varName = cssVar.replace('--', '');
      const camelCaseName = varName.replace(/-([a-z])/g, (g) => g[1].toUpperCase());

      properties.push({
        name: camelCaseName,
        cssVar,
        type: 'color',
        defaultValue: '#6b7280',
        category: 'colors',
        label: varName,
      });
    }
  });

  return properties;
};

export const parseComponentSource = async (
  fileName: string,
  sourceCode: string
): Promise<ComponentMeta | null> => {
  try {
    const ast = parser.parse(sourceCode, {
      sourceType: 'module',
      plugins: ['typescript', 'jsx'],
    });

    let componentName = '';
    let props: ComponentProp[] = [];

    traverse(ast, {
      ExportDefaultDeclaration(path) {
        const declaration = path.node.declaration;
        if (t.isIdentifier(declaration)) {
          componentName = declaration.name;
        } else if (t.isFunctionDeclaration(declaration) && declaration.id) {
          componentName = declaration.id.name;
        } else if (t.isArrowFunctionExpression(declaration)) {
          const parent = path.parent;
          if (t.isVariableDeclarator(parent) && t.isIdentifier(parent.id)) {
            componentName = parent.id.name;
          }
        }
      },

      FunctionDeclaration(path) {
        if (path.node.id && /^[A-Z]/.test(path.node.id.name) && !componentName) {
          componentName = path.node.id.name;
        }
      },

      VariableDeclarator(path) {
        if (
          t.isIdentifier(path.node.id) &&
          /^[A-Z]/.test(path.node.id.name) &&
          t.isArrowFunctionExpression(path.node.init) &&
          !componentName
        ) {
          componentName = path.node.id.name;
        }
      },

      TSInterfaceDeclaration(path) {
        const interfaceName = path.node.id.name;
        if (interfaceName.includes('Props') || interfaceName.includes(componentName)) {
          props = extractPropsFromInterface(path.node);
        }
      },

      TSTypeLiteral(path) {
        const typeAnnotationPath = path.findParent((p) => t.isTSTypeAnnotation(p.node));
        if (typeAnnotationPath) {
          const paramPath = typeAnnotationPath.findParent((p) =>
            t.isIdentifier(p.node)
          );
          if (paramPath && (paramPath.node as t.Identifier).name === 'props') {
            props = extractPropsFromInterface(path.node);
          }
        }
      },
    });

    if (!componentName) {
      const baseName = fileName.replace(/\.[^/.]+$/, '');
      componentName = baseName.charAt(0).toUpperCase() + baseName.slice(1);
    }

    const cssVariables = extractCssVariables(sourceCode);
    const styleProperties = inferStyleProperties(componentName, cssVariables);

    return {
      id: `component-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: componentName,
      filePath: fileName,
      props,
      styleProperties,
      cssVariables,
      sourceCode,
    };
  } catch (error) {
    console.error('Error parsing component:', error);
    return null;
  }
};

export const parseMultipleComponents = async (
  files: { name: string; content: string }[]
): Promise<ComponentMeta[]> => {
  const results: ComponentMeta[] = [];

  for (const file of files) {
    if (/\.(tsx?|jsx?)$/.test(file.name)) {
      const meta = await parseComponentSource(file.name, file.content);
      if (meta) {
        results.push(meta);
      }
    }
  }

  return results;
};
