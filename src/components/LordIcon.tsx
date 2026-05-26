export interface LordIconProps {
  id: string; // Lordicon alphanumeric ID (e.g. 'msoeawqm') or full URL
  trigger?: 'hover' | 'click' | 'loop' | 'loop-on-hover' | 'morph' | 'boomerang' | 'in';
  size?: number;
  className?: string;
  colors?: {
    primary?: string;
    secondary?: string;
  };
  stroke?: string | number;
}

export function LordIcon({
  id,
  trigger = 'hover',
  size = 32,
  className = '',
  colors,
  stroke,
}: LordIconProps) {
  // Resolve ID to CDN URL if it's not already a full URL
  const src = id.startsWith('http') ? id : `https://cdn.lordicon.com/${id}.json`;

  // Construct color string (format: "primary:#hex,secondary:#hex")
  // We include both lowercase and uppercase variants to support different Lordicon JSON naming conventions (e.g. 'Primary' vs 'primary')
  const colorString = colors
    ? `primary:${colors.primary || '#10b981'},Primary:${colors.primary || '#10b981'},secondary:${colors.secondary || '#64748b'},Secondary:${colors.secondary || '#64748b'}`
    : undefined;

  const customStyle = {
    width: '100%',
    height: '100%',
    '--lord-icon-primary': colors?.primary || '#10b981',
    '--lord-icon-Primary': colors?.primary || '#10b981',
    '--lord-icon-secondary': colors?.secondary || '#64748b',
    '--lord-icon-Secondary': colors?.secondary || '#64748b',
  } as React.CSSProperties;

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <lord-icon
        src={src}
        trigger={trigger}
        colors={colorString}
        stroke={stroke}
        style={customStyle}
      />
    </div>
  );
}
