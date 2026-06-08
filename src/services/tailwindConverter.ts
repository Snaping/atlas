const propertyMap: Record<string, (value: string | number) => string> = {
  backgroundColor: (v) => {
    if (typeof v === 'string') {
      const hex = v.replace('#', '');
      if (hex.length === 6 || hex.length === 3) {
        return `bg-[#${hex}]`;
      }
      return `bg-${v}`;
    }
    return '';
  },
  color: (v) => {
    if (typeof v === 'string') {
      const hex = v.replace('#', '');
      if (hex.length === 6 || hex.length === 3) {
        return `text-[#${hex}]`;
      }
      return `text-${v}`;
    }
    return '';
  },
  borderColor: (v) => {
    if (typeof v === 'string') {
      const hex = v.replace('#', '');
      if (hex.length === 6 || hex.length === 3) {
        return `border-[#${hex}]`;
      }
      return `border-${v}`;
    }
    return '';
  },
  padding: (v) => `p-[${v}px]`,
  paddingX: (v) => `px-[${v}px]`,
  paddingY: (v) => `py-[${v}px]`,
  margin: (v) => `m-[${v}px]`,
  marginTop: (v) => `mt-[${v}px]`,
  marginBottom: (v) => `mb-[${v}px]`,
  marginLeft: (v) => `ml-[${v}px]`,
  marginRight: (v) => `mr-[${v}px]`,
  borderRadius: (v) => {
    const radiusMap: Record<number, string> = {
      0: 'rounded-none',
      2: 'rounded-sm',
      4: 'rounded',
      6: 'rounded-md',
      8: 'rounded-lg',
      12: 'rounded-xl',
      16: 'rounded-2xl',
      24: 'rounded-3xl',
      9999: 'rounded-full',
    };
    const num = typeof v === 'number' ? v : parseInt(String(v), 10);
    return radiusMap[num] || `rounded-[${num}px]`;
  },
  borderWidth: (v) => `border-[${v}px]`,
  boxShadow: (v) => {
    const shadowMap: Record<string, string> = {
      none: 'shadow-none',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
      '2xl': 'shadow-2xl',
    };
    return shadowMap[String(v)] || `shadow-[${v}]`;
  },
  fontSize: (v) => `text-[${v}px]`,
  fontWeight: (v) => {
    const weightMap: Record<string, string> = {
      '300': 'font-light',
      '400': 'font-normal',
      '500': 'font-medium',
      '600': 'font-semibold',
      '700': 'font-bold',
      '800': 'font-extrabold',
    };
    return weightMap[String(v)] || `font-[${v}]`;
  },
  lineHeight: (v) => `leading-[${v}]`,
  width: (v) => `w-[${v}px]`,
  height: (v) => (v === 'auto' ? 'h-auto' : `h-[${v}px]`),
  opacity: (v) => `opacity-[${v}]`,
  cursor: (v) => `cursor-${v}`,
};

export const styleToTailwind = (
  styleOverrides: Record<string, string | number>
): string[] => {
  const classes: string[] = [];

  Object.entries(styleOverrides).forEach(([key, value]) => {
    const converter = propertyMap[key];
    if (converter) {
      const twClass = converter(value);
      if (twClass) {
        classes.push(twClass);
      }
    }
  });

  return classes;
};

export const styleObjectToTailwindString = (
  styleOverrides: Record<string, string | number>
): string => {
  return styleToTailwind(styleOverrides).join(' ');
};
