import React from 'react';

interface IconProps {
  className?: string;
  color?: string;
}

/**
 * Geometric Brand Logo Mark
 * Minimal geometric mark combining a leaf shape with a precision architectural line.
 */
export const LogoMark: React.FC<{
  className?: string;
  color?: string;
  id?: string;
  svgRef?: React.Ref<SVGSVGElement>;
}> = ({
  className = 'w-8 h-8',
  color = 'currentColor',
  id = 'logo-leaf-mark',
  svgRef,
}) => (
  <svg
    ref={svgRef}
    id={id}
    className={className}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="GreenGods logo"
  >
    <path
      d="M16 2L6 12C6 12 6 22 16 22C26 22 26 12 26 12L16 2Z"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="square"
    />
    <path d="M16 2V22" stroke={color} strokeWidth="2" strokeLinecap="square" />
    <path d="M6 12H26" stroke={color} strokeWidth="1" strokeDasharray="2 2" />
  </svg>
);

export const PhoneIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', color = 'currentColor' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const EmailIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', color = 'currentColor' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', color = 'currentColor' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export const CheckmarkIcon: React.FC<IconProps> = ({ className = 'w-4 h-4', color = 'currentColor' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="square"
    strokeLinejoin="miter"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const ChevronIcon: React.FC<IconProps & { direction?: 'up' | 'down' | 'left' | 'right' }> = ({
  className = 'w-4 h-4',
  color = 'currentColor',
  direction = 'down',
}) => {
  const rotation = {
    down: 'rotate-0',
    up: 'rotate-180',
    left: 'rotate-90',
    right: '-rotate-90',
  }[direction];

  return (
    <svg
      className={`${className} transform ${rotation}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
};
