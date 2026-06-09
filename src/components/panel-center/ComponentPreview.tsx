import { memo } from 'react';
import type { ComponentMeta, StyleOverride } from '../../types';
import { formatValueWithUnit } from '../../utils';

interface ComponentPreviewProps {
  component: ComponentMeta;
  styleOverrides: StyleOverride;
}

/** Map non-standard property names to real CSS property names */
const CSS_PROPERTY_MAP: Record<string, string | string[]> = {
  paddingX: ['paddingLeft', 'paddingRight'],
  paddingY: ['paddingTop', 'paddingBottom'],
};

/** Properties that cannot be expressed as inline styles */
const SKIP_PROPERTIES = new Set(['hoverBackgroundColor']);

export const ComponentPreview = memo(function ComponentPreview({
  component,
  styleOverrides,
}: ComponentPreviewProps) {
  const getComputedStyle = (): React.CSSProperties => {
    const style: Record<string, unknown> = {
      transition: 'all 0.2s ease',
    };

    component.styleProperties.forEach((prop) => {
      if (SKIP_PROPERTIES.has(prop.name)) return;

      const value = styleOverrides[prop.name] ?? prop.defaultValue;

      let cssValue: string | number;
      if (prop.type === 'color') {
        cssValue = value as string;
      } else if (prop.type === 'length' || prop.type === 'number') {
        cssValue = formatValueWithUnit(value, prop.unit);
      } else if (prop.type === 'select') {
        if (prop.name === 'boxShadow') {
          const shadowMap: Record<string, string> = {
            none: 'none',
            sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
            '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          };
          cssValue = shadowMap[String(value)] || String(value);
        } else {
          cssValue = value as string;
        }
      } else {
        cssValue = value as string;
      }

      const mapped = CSS_PROPERTY_MAP[prop.name];
      if (mapped) {
        // Apply to multiple CSS properties (e.g., paddingX → paddingLeft + paddingRight)
        const targets = Array.isArray(mapped) ? mapped : [mapped];
        targets.forEach((cssKey) => {
          style[cssKey] = cssValue;
        });
      } else {
        // prop.name is already a valid camelCase React style key
        style[prop.name] = cssValue;
      }
    });

    return style as React.CSSProperties;
  };

  const renderComponent = () => {
    const computedStyle = getComputedStyle();
    const name = component.name.toLowerCase();

    // Helper: add borderStyle when borderWidth is present
    const withBorder = (style: React.CSSProperties): React.CSSProperties => ({
      ...style,
      borderStyle: style.borderWidth ? 'solid' : 'none',
    });

    if (name.includes('button')) {
      return (
        <button
          style={withBorder(computedStyle)}
          className="font-medium cursor-pointer hover:opacity-90 active:scale-[0.98]"
        >
          Button
        </button>
      );
    }

    if (name.includes('card')) {
      return (
        <div
          style={withBorder(computedStyle)}
          className="overflow-hidden"
        >
          <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 14 }}>
            Card Title
          </div>
          <div style={{ fontSize: 13, opacity: 0.8, lineHeight: 1.5 }}>
            This is a sample card content. You can customize every aspect of this component using the style panel.
          </div>
        </div>
      );
    }

    if (name.includes('badge')) {
      return (
        <span style={computedStyle} className="inline-block font-medium">
          Badge
        </span>
      );
    }

    if (name.includes('heading') || name.includes('title')) {
      return (
        <div style={computedStyle} className="font-bold">
          Heading Text
        </div>
      );
    }

    if (name.includes('input')) {
      return (
        <input
          style={{
            ...computedStyle,
            borderStyle: 'solid',
            outline: 'none',
          }}
          placeholder="Enter text..."
          className="font-medium"
        />
      );
    }

    if (name.includes('modal')) {
      return (
        <div
          style={withBorder(computedStyle)}
          className="overflow-hidden"
        >
          <div style={{ fontWeight: 600, marginBottom: 12, fontSize: 16 }}>
            Modal Title
          </div>
          <div style={{ fontSize: 13, opacity: 0.8, lineHeight: 1.5, marginBottom: 16 }}>
            Modal content goes here. Customize the appearance using the style controls.
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button
              style={{
                padding: '6px 16px',
                borderRadius: 6,
                border: '1px solid #d1d5db',
                background: 'transparent',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              style={{
                padding: '6px 16px',
                borderRadius: 6,
                border: 'none',
                background: '#3b82f6',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Confirm
            </button>
          </div>
        </div>
      );
    }

    return (
      <div
        style={computedStyle}
        className="flex items-center justify-center text-sm font-medium"
      >
        {component.name}
      </div>
    );
  };

  return <div className="w-full h-full flex items-center justify-center">{renderComponent()}</div>;
});
