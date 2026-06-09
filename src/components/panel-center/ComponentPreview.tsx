import { memo } from 'react';
import type { ComponentMeta, StyleOverride } from '../../types';
import { formatValueWithUnit } from '../../utils';

interface ComponentPreviewProps {
  component: ComponentMeta;
  styleOverrides: StyleOverride;
}

export const ComponentPreview = memo(function ComponentPreview({
  component,
  styleOverrides,
}: ComponentPreviewProps) {
  const getComputedStyle = (): React.CSSProperties => {
    const style: React.CSSProperties = {
      transition: 'all 0.2s ease',
    };

    component.styleProperties.forEach((prop) => {
      const value = styleOverrides[prop.name] ?? prop.defaultValue;

      // Skip hover-only properties (cannot be applied via inline style)
      if (prop.name === 'hoverBackgroundColor') return;

      const setStyleValue = (key: string, val: unknown) => {
        (style as Record<string, unknown>)[key] = val;
      };

      if (prop.type === 'color') {
        if (prop.name === 'paddingX' || prop.name === 'paddingY') return;
        setStyleValue(prop.name, value as string);
      } else if (prop.type === 'length' || prop.type === 'number') {
        const formatted = formatValueWithUnit(value, prop.unit);
        if (prop.name === 'paddingX') {
          setStyleValue('paddingLeft', formatted);
          setStyleValue('paddingRight', formatted);
        } else if (prop.name === 'paddingY') {
          setStyleValue('paddingTop', formatted);
          setStyleValue('paddingBottom', formatted);
        } else {
          setStyleValue(prop.name, formatted);
        }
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
          style.boxShadow = shadowMap[String(value)] || String(value);
        } else {
          setStyleValue(prop.name, value as string);
        }
      }
    });

    return style;
  };

  const renderComponent = () => {
    const computedStyle = getComputedStyle();
    const name = component.name.toLowerCase();

    if (name.includes('button')) {
      return (
        <button
          style={{
            ...computedStyle,
            borderStyle: computedStyle.borderWidth ? 'solid' : 'none',
          }}
          className="font-medium cursor-pointer hover:opacity-90 active:scale-[0.98] transition-transform"
        >
          Button
        </button>
      );
    }

    if (name.includes('card')) {
      return (
        <div
          style={{
            ...computedStyle,
            borderStyle: computedStyle.borderWidth ? 'solid' : 'none',
          }}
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
          style={{
            ...computedStyle,
            borderStyle: computedStyle.borderWidth ? 'solid' : 'none',
          }}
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
