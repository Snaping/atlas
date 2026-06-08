import type { ComponentMeta } from '../types';

const buttonSource = `interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  onClick 
}: ButtonProps) => {
  const baseStyles = {
    '--bg-color': '#3b82f6',
    '--text-color': '#ffffff',
    '--padding-x': '16px',
    '--padding-y': '8px',
    '--radius': '8px',
    '--font-size': '14px',
  } as React.CSSProperties;

  return (
    <button 
      style={baseStyles}
      disabled={disabled}
      onClick={onClick}
      className="transition-all duration-200 hover:opacity-90"
    >
      {children}
    </button>
  );
};

export default Button;`;

const cardSource = `interface CardProps {
  children: React.ReactNode;
  title?: string;
  padding?: number;
  shadow?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = ({ 
  children, 
  title, 
  padding = 16,
  shadow = 'md'
}: CardProps) => {
  const styles = {
    '--bg-color': '#ffffff',
    '--text-color': '#1f2937',
    '--padding': padding,
    '--radius': '12px',
    '--shadow': shadow,
    '--border-width': '1px',
    '--border-color': '#e5e7eb',
  } as React.CSSProperties;

  return (
    <div style={styles} className="card">
      {title && <h3 style={{ margin: 0, marginBottom: 12 }}>{title}</h3>}
      {children}
    </div>
  );
};

export default Card;`;

const badgeSource = `interface BadgeProps {
  children: React.ReactNode;
  color?: string;
}

export const Badge = ({ children, color = '#10b981' }: BadgeProps) => {
  const styles = {
    '--bg-color': color,
    '--text-color': '#ffffff',
    '--padding-x': '8px',
    '--padding-y': '4px',
    '--radius': '9999px',
    '--font-size': '12px',
    '--font-weight': '500',
  } as React.CSSProperties;

  return <span style={styles}>{children}</span>;
};

export default Badge;`;

const headingSource = `interface HeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  align?: 'left' | 'center' | 'right';
}

export const Heading = ({ 
  children, 
  level = 2,
  align = 'left'
}: HeadingProps) => {
  const Tag = \`h\${level}\` as keyof JSX.IntrinsicElements;
  
  const styles = {
    '--text-color': '#111827',
    '--font-size': level === 1 ? '36px' : level === 2 ? '28px' : '20px',
    '--font-weight': '700',
    '--line-height': '1.2',
    textAlign: align,
  } as React.CSSProperties;

  return <Tag style={styles}>{children}</Tag>;
};

export default Heading;`;

const inputSource = `interface InputProps {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

export const Input = ({ 
  value, 
  placeholder, 
  onChange,
  disabled = false
}: InputProps) => {
  const styles = {
    '--bg-color': '#ffffff',
    '--text-color': '#1f2937',
    '--padding-x': '12px',
    '--padding-y': '8px',
    '--radius': '6px',
    '--border-width': '1px',
    '--border-color': '#d1d5db',
    '--font-size': '14px',
  } as React.CSSProperties;

  return (
    <input
      style={styles}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
    />
  );
};

export default Input;`;

const modalSource = `interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

export const Modal = ({ 
  isOpen, 
  onClose, 
  children, 
  title 
}: ModalProps) => {
  if (!isOpen) return null;

  const styles = {
    '--bg-color': '#ffffff',
    '--text-color': '#1f2937',
    '--padding': '24px',
    '--radius': '16px',
    '--shadow': '2xl',
    '--width': '480px',
  } as React.CSSProperties;

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div style={styles} className="relative z-10">
        {title && <h2 style={{ margin: 0, marginBottom: 16 }}>{title}</h2>}
        {children}
      </div>
    </div>
  );
};

export default Modal;`;

export const demoComponents: ComponentMeta[] = [
  {
    id: 'demo-button',
    name: 'Button',
    filePath: './Button.tsx',
    props: [
      { name: 'children', type: 'ReactNode', required: true, description: '按钮内容' },
      { name: 'variant', type: 'primary | secondary | outline', required: false, defaultValue: 'primary' },
      { name: 'size', type: 'sm | md | lg', required: false, defaultValue: 'md' },
      { name: 'disabled', type: 'boolean', required: false, defaultValue: false },
      { name: 'onClick', type: '() => void', required: false },
    ],
    styleProperties: [
      { name: 'backgroundColor', cssVar: '--bg-color', type: 'color', defaultValue: '#3b82f6', category: 'colors', label: '背景颜色' },
      { name: 'color', cssVar: '--text-color', type: 'color', defaultValue: '#ffffff', category: 'colors', label: '文字颜色' },
      { name: 'hoverBackgroundColor', cssVar: '--hover-bg-color', type: 'color', defaultValue: '#2563eb', category: 'colors', label: '悬停背景色' },
      { name: 'borderColor', cssVar: '--border-color', type: 'color', defaultValue: 'transparent', category: 'colors', label: '边框颜色' },
      { name: 'paddingX', cssVar: '--padding-x', type: 'length', defaultValue: 16, min: 0, max: 64, unit: 'px', category: 'spacing', label: '水平内边距' },
      { name: 'paddingY', cssVar: '--padding-y', type: 'length', defaultValue: 8, min: 0, max: 64, unit: 'px', category: 'spacing', label: '垂直内边距' },
      { name: 'margin', cssVar: '--margin', type: 'length', defaultValue: 0, min: 0, max: 64, unit: 'px', category: 'spacing', label: '外边距' },
      { name: 'borderRadius', cssVar: '--radius', type: 'length', defaultValue: 8, min: 0, max: 48, unit: 'px', category: 'borders', label: '圆角' },
      { name: 'borderWidth', cssVar: '--border-width', type: 'length', defaultValue: 0, min: 0, max: 12, unit: 'px', category: 'borders', label: '边框宽度' },
      { name: 'fontSize', cssVar: '--font-size', type: 'length', defaultValue: 14, min: 10, max: 32, unit: 'px', category: 'typography', label: '字体大小' },
      { name: 'fontWeight', cssVar: '--font-weight', type: 'select', defaultValue: '500', options: ['300', '400', '500', '600', '700'], category: 'typography', label: '字体粗细' },
      { name: 'width', cssVar: '--width', type: 'length', defaultValue: 'auto', min: 50, max: 400, unit: 'px', category: 'layout', label: '宽度' },
      { name: 'height', cssVar: '--height', type: 'length', defaultValue: 'auto', min: 30, max: 100, unit: 'px', category: 'layout', label: '高度' },
    ],
    cssVariables: ['--bg-color', '--text-color', '--padding-x', '--padding-y', '--radius', '--font-size'],
    sourceCode: buttonSource,
  },
  {
    id: 'demo-card',
    name: 'Card',
    filePath: './Card.tsx',
    props: [
      { name: 'children', type: 'ReactNode', required: true },
      { name: 'title', type: 'string', required: false },
      { name: 'padding', type: 'number', required: false, defaultValue: 16 },
      { name: 'shadow', type: 'none | sm | md | lg', required: false, defaultValue: 'md' },
    ],
    styleProperties: [
      { name: 'backgroundColor', cssVar: '--bg-color', type: 'color', defaultValue: '#ffffff', category: 'colors', label: '背景颜色' },
      { name: 'color', cssVar: '--text-color', type: 'color', defaultValue: '#1f2937', category: 'colors', label: '文字颜色' },
      { name: 'borderColor', cssVar: '--border-color', type: 'color', defaultValue: '#e5e7eb', category: 'colors', label: '边框颜色' },
      { name: 'padding', cssVar: '--padding', type: 'length', defaultValue: 16, min: 0, max: 64, unit: 'px', category: 'spacing', label: '内边距' },
      { name: 'margin', cssVar: '--margin', type: 'length', defaultValue: 0, min: 0, max: 64, unit: 'px', category: 'spacing', label: '外边距' },
      { name: 'borderRadius', cssVar: '--radius', type: 'length', defaultValue: 12, min: 0, max: 48, unit: 'px', category: 'borders', label: '圆角' },
      { name: 'borderWidth', cssVar: '--border-width', type: 'length', defaultValue: 1, min: 0, max: 12, unit: 'px', category: 'borders', label: '边框宽度' },
      { name: 'boxShadow', cssVar: '--shadow', type: 'select', defaultValue: 'md', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl'], category: 'shadows', label: '阴影' },
      { name: 'width', cssVar: '--width', type: 'length', defaultValue: 320, min: 100, max: 800, unit: 'px', category: 'layout', label: '宽度' },
      { name: 'height', cssVar: '--height', type: 'length', defaultValue: 'auto', min: 100, max: 600, unit: 'px', category: 'layout', label: '高度' },
    ],
    cssVariables: ['--bg-color', '--text-color', '--padding', '--radius', '--shadow', '--border-width', '--border-color'],
    sourceCode: cardSource,
  },
  {
    id: 'demo-badge',
    name: 'Badge',
    filePath: './Badge.tsx',
    props: [
      { name: 'children', type: 'ReactNode', required: true },
      { name: 'color', type: 'string', required: false, defaultValue: '#10b981' },
    ],
    styleProperties: [
      { name: 'backgroundColor', cssVar: '--bg-color', type: 'color', defaultValue: '#10b981', category: 'colors', label: '背景颜色' },
      { name: 'color', cssVar: '--text-color', type: 'color', defaultValue: '#ffffff', category: 'colors', label: '文字颜色' },
      { name: 'paddingX', cssVar: '--padding-x', type: 'length', defaultValue: 8, min: 0, max: 32, unit: 'px', category: 'spacing', label: '水平内边距' },
      { name: 'paddingY', cssVar: '--padding-y', type: 'length', defaultValue: 4, min: 0, max: 16, unit: 'px', category: 'spacing', label: '垂直内边距' },
      { name: 'borderRadius', cssVar: '--radius', type: 'length', defaultValue: 9999, min: 0, max: 9999, unit: 'px', category: 'borders', label: '圆角' },
      { name: 'fontSize', cssVar: '--font-size', type: 'length', defaultValue: 12, min: 10, max: 20, unit: 'px', category: 'typography', label: '字体大小' },
      { name: 'fontWeight', cssVar: '--font-weight', type: 'select', defaultValue: '500', options: ['300', '400', '500', '600', '700'], category: 'typography', label: '字体粗细' },
      { name: 'width', cssVar: '--width', type: 'length', defaultValue: 'auto', min: 40, max: 200, unit: 'px', category: 'layout', label: '宽度' },
    ],
    cssVariables: ['--bg-color', '--text-color', '--padding-x', '--padding-y', '--radius', '--font-size', '--font-weight'],
    sourceCode: badgeSource,
  },
  {
    id: 'demo-heading',
    name: 'Heading',
    filePath: './Heading.tsx',
    props: [
      { name: 'children', type: 'ReactNode', required: true },
      { name: 'level', type: '1 | 2 | 3 | 4 | 5 | 6', required: false, defaultValue: 2 },
      { name: 'align', type: 'left | center | right', required: false, defaultValue: 'left' },
    ],
    styleProperties: [
      { name: 'color', cssVar: '--text-color', type: 'color', defaultValue: '#111827', category: 'colors', label: '文字颜色' },
      { name: 'margin', cssVar: '--margin', type: 'length', defaultValue: 0, min: 0, max: 64, unit: 'px', category: 'spacing', label: '外边距' },
      { name: 'fontSize', cssVar: '--font-size', type: 'length', defaultValue: 28, min: 12, max: 72, unit: 'px', category: 'typography', label: '字体大小' },
      { name: 'fontWeight', cssVar: '--font-weight', type: 'select', defaultValue: '700', options: ['300', '400', '500', '600', '700', '800'], category: 'typography', label: '字体粗细' },
      { name: 'lineHeight', cssVar: '--line-height', type: 'number', defaultValue: 1.2, min: 1, max: 3, category: 'typography', label: '行高' },
      { name: 'width', cssVar: '--width', type: 'length', defaultValue: 'auto', min: 100, max: 800, unit: 'px', category: 'layout', label: '宽度' },
    ],
    cssVariables: ['--text-color', '--font-size', '--font-weight', '--line-height'],
    sourceCode: headingSource,
  },
  {
    id: 'demo-input',
    name: 'Input',
    filePath: './Input.tsx',
    props: [
      { name: 'value', type: 'string', required: false },
      { name: 'placeholder', type: 'string', required: false },
      { name: 'onChange', type: '(value: string) => void', required: false },
      { name: 'disabled', type: 'boolean', required: false, defaultValue: false },
    ],
    styleProperties: [
      { name: 'backgroundColor', cssVar: '--bg-color', type: 'color', defaultValue: '#ffffff', category: 'colors', label: '背景颜色' },
      { name: 'color', cssVar: '--text-color', type: 'color', defaultValue: '#1f2937', category: 'colors', label: '文字颜色' },
      { name: 'borderColor', cssVar: '--border-color', type: 'color', defaultValue: '#d1d5db', category: 'colors', label: '边框颜色' },
      { name: 'paddingX', cssVar: '--padding-x', type: 'length', defaultValue: 12, min: 0, max: 48, unit: 'px', category: 'spacing', label: '水平内边距' },
      { name: 'paddingY', cssVar: '--padding-y', type: 'length', defaultValue: 8, min: 0, max: 32, unit: 'px', category: 'spacing', label: '垂直内边距' },
      { name: 'borderRadius', cssVar: '--radius', type: 'length', defaultValue: 6, min: 0, max: 24, unit: 'px', category: 'borders', label: '圆角' },
      { name: 'borderWidth', cssVar: '--border-width', type: 'length', defaultValue: 1, min: 0, max: 8, unit: 'px', category: 'borders', label: '边框宽度' },
      { name: 'fontSize', cssVar: '--font-size', type: 'length', defaultValue: 14, min: 10, max: 24, unit: 'px', category: 'typography', label: '字体大小' },
      { name: 'width', cssVar: '--width', type: 'length', defaultValue: 280, min: 100, max: 600, unit: 'px', category: 'layout', label: '宽度' },
      { name: 'height', cssVar: '--height', type: 'length', defaultValue: 40, min: 24, max: 60, unit: 'px', category: 'layout', label: '高度' },
    ],
    cssVariables: ['--bg-color', '--text-color', '--padding-x', '--padding-y', '--radius', '--border-width', '--border-color', '--font-size'],
    sourceCode: inputSource,
  },
  {
    id: 'demo-modal',
    name: 'Modal',
    filePath: './Modal.tsx',
    props: [
      { name: 'isOpen', type: 'boolean', required: true },
      { name: 'onClose', type: '() => void', required: true },
      { name: 'children', type: 'ReactNode', required: true },
      { name: 'title', type: 'string', required: false },
    ],
    styleProperties: [
      { name: 'backgroundColor', cssVar: '--bg-color', type: 'color', defaultValue: '#ffffff', category: 'colors', label: '背景颜色' },
      { name: 'color', cssVar: '--text-color', type: 'color', defaultValue: '#1f2937', category: 'colors', label: '文字颜色' },
      { name: 'padding', cssVar: '--padding', type: 'length', defaultValue: 24, min: 0, max: 64, unit: 'px', category: 'spacing', label: '内边距' },
      { name: 'borderRadius', cssVar: '--radius', type: 'length', defaultValue: 16, min: 0, max: 48, unit: 'px', category: 'borders', label: '圆角' },
      { name: 'boxShadow', cssVar: '--shadow', type: 'select', defaultValue: '2xl', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl'], category: 'shadows', label: '阴影' },
      { name: 'width', cssVar: '--width', type: 'length', defaultValue: 480, min: 200, max: 800, unit: 'px', category: 'layout', label: '宽度' },
      { name: 'height', cssVar: '--height', type: 'length', defaultValue: 'auto', min: 200, max: 600, unit: 'px', category: 'layout', label: '高度' },
    ],
    cssVariables: ['--bg-color', '--text-color', '--padding', '--radius', '--shadow', '--width'],
    sourceCode: modalSource,
  },
];
