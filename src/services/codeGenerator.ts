import type { ComponentMeta, CanvasInstance, GeneratedCode } from '../types';
import { styleObjectToTailwindString } from './tailwindConverter';

const formatStyleObject = (
  styleOverrides: Record<string, string | number>,
  indent: string = '  '
): string => {
  const entries = Object.entries(styleOverrides);
  if (entries.length === 0) return '';

  const lines = entries.map(([key, value]) => {
    const formattedValue = typeof value === 'string' ? `'${value}'` : value;
    return `${indent}${key}: ${formattedValue},`;
  });

  return `{\n${lines.join('\n')}\n${indent.slice(0, -2)}}`;
};

const generateReactCode = (
  component: ComponentMeta,
  instance: CanvasInstance
): string => {
  const hasStyleOverrides = Object.keys(instance.styleOverrides).length > 0;
  const hasPropOverrides = Object.keys(instance.propOverrides).length > 0;

  let styleProp = '';
  if (hasStyleOverrides) {
    styleProp = `\n  style={${formatStyleObject(instance.styleOverrides, '    ')}}`;
  }

  let propsString = '';
  if (hasPropOverrides) {
    propsString = Object.entries(instance.propOverrides)
      .map(([key, value]) => {
        const formattedValue = typeof value === 'string' ? `"${value}"` : `{${String(value)}}`;
        return `\n  ${key}=${formattedValue}`;
      })
      .join('');
  }

  const children = component.props.find((p) => p.name === 'children')
    ? `\n  {/* Add children here */}`
    : '';

  const closingTag = children ? `\n</${component.name}>` : ' />';

  return `import { ${component.name} } from './${component.name}';

export const Styled${component.name} = () => {
  return (
    <${component.name}${styleProp}${propsString}${children}${closingTag}
  );
};`;
};

const generateVueCode = (
  component: ComponentMeta,
  instance: CanvasInstance
): string => {
  const hasStyleOverrides = Object.keys(instance.styleOverrides).length > 0;
  const hasPropOverrides = Object.keys(instance.propOverrides).length > 0;

  let styleBinding = '';
  if (hasStyleOverrides) {
    styleBinding = `\n  :style="${formatStyleObject(instance.styleOverrides, '    ')}"`;
  }

  let propsString = '';
  if (hasPropOverrides) {
    propsString = Object.entries(instance.propOverrides)
      .map(([key, value]) => {
        const formattedValue = typeof value === 'string' ? `"${value}"` : `'${String(value)}'`;
        return `\n  :${key}="${formattedValue}"`;
      })
      .join('');
  }

  const children = component.props.find((p) => p.name === 'children')
    ? `\n  <!-- Add children here -->`
    : '';

  return `<template>
  <${component.name}${styleBinding}${propsString}${children}
  />
</template>

<script setup lang="ts">
import { ${component.name} } from './${component.name}.vue';
</script>`;
};

const generateTailwindCode = (
  component: ComponentMeta,
  instance: CanvasInstance
): string => {
  const tailwindClasses = styleObjectToTailwindString(instance.styleOverrides);

  let propsString = '';
  const hasPropOverrides = Object.keys(instance.propOverrides).length > 0;
  if (hasPropOverrides) {
    propsString = Object.entries(instance.propOverrides)
      .map(([key, value]) => {
        const formattedValue = typeof value === 'string' ? `"${value}"` : `{${String(value)}}`;
        return `\n  ${key}=${formattedValue}`;
      })
      .join('');
  }

  const className = tailwindClasses ? ` className="${tailwindClasses}"` : '';

  const children = component.props.find((p) => p.name === 'children')
    ? `\n  {/* Add children here */}`
    : '';

  const closingTag = children ? `\n</div>` : ' />';

  return `// Tailwind CSS version
// Replace with your component or use these classes directly

export const Styled${component.name} = () => {
  return (
    <div${className}${propsString}${children}${closingTag}
  );
};

/* Generated Tailwind classes:
${tailwindClasses.split(' ').join('\n')}
*/`;
};

export const generateCode = (
  component: ComponentMeta | undefined,
  instance: CanvasInstance | undefined
): GeneratedCode => {
  if (!component || !instance) {
    return {
      react: '// Select a component on the canvas to see generated code',
      vue: '// Select a component on the canvas to see generated code',
      tailwind: '// Select a component on the canvas to see generated code',
    };
  }

  return {
    react: generateReactCode(component, instance),
    vue: generateVueCode(component, instance),
    tailwind: generateTailwindCode(component, instance),
  };
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy:', error);
    return false;
  }
};

export const downloadFile = (content: string, filename: string): void => {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
