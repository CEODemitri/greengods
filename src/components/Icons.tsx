import React from 'react';

interface IconProps {
  className?: string;
  color?: string;
}

/**
 * Geometric Brand Logo Mark
 * Symmetrical botanical laurel wreath framing a central Zeus lightning bolt.
 */
export const LogoMark: React.FC<{
  className?: string;
  color?: string;
  id?: string;
  svgRef?: React.Ref<SVGSVGElement>;
}> = ({
  className = 'w-8 h-8',
  color = 'currentColor',
  id = 'logo-zeus-laurel-mark',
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
    {/* Left botanical laurel wing */}
    <path d="M12 26.5C8.5 25 5.5 22 5.5 18C8.5 19 11 22 12 26.5Z" fill="#3A8E4C" />
    <path d="M8.5 20C5 18 3.5 14 4.5 10C7.5 12 9.5 15.5 8.5 20Z" fill="#3A8E4C" />
    <path d="M9 12C6.5 9.5 6 6 8.5 3.5C10.5 6 11 9 9 12Z" fill="#3A8E4C" />
    {/* Right botanical laurel wing */}
    <path d="M20 26.5C23.5 25 26.5 22 26.5 18C23.5 19 21 22 20 26.5Z" fill="#3A8E4C" />
    <path d="M23.5 20C27 18 28.5 14 27.5 10C24.5 12 22.5 15.5 23.5 20Z" fill="#3A8E4C" />
    <path d="M23 12C25.5 9.5 26 6 23.5 3.5C21.5 6 21 9 23 12Z" fill="#3A8E4C" />
    {/* Central Zeus lightning bolt */}
    <path
      d="M18 2.5L11.5 16.5H16L14 29.5L20.5 14.5H16.2L18 2.5Z"
      fill={color}
    />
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
