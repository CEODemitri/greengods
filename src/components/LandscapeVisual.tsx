import React from 'react';

interface LandscapeVisualProps {
  className?: string;
  variant?: 'hero' | 'gutter' | 'hedge' | 'lawn';
}

export const LandscapeVisual: React.FC<LandscapeVisualProps> = ({
  className = '',
  variant = 'hero',
}) => {
  return (
    <div
      className={`relative w-full h-full bg-[#F5F5F5] border border-[#E5E5E5] flex flex-col justify-between overflow-hidden select-none ${className}`}
      style={{ minHeight: '380px' }}
      role="img"
      aria-label={`Landscape Visual: ${variant} architectural outdoor blueprint`}
    >
      {/* Precision Grid Blueprint Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-40 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`blueprint-grid-${variant}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E5E5E5" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#blueprint-grid-${variant})`} />
      </svg>

      {/* Architectural Outdoor Geometric Elements (Flat Colors, Precision Lines) */}
      <div className="relative z-10 p-6 flex justify-between items-start">
        <div className="bg-[#000000] text-white text-[10px] font-inter font-semibold uppercase tracking-[0.14em] px-2.5 py-1">
          {variant === 'hero' ? 'Architectural Spec' : variant.toUpperCase()}
        </div>
        <div className="text-[11px] font-inter font-medium text-[#666666] tracking-wider uppercase">
          Precision Outdoor Care
        </div>
      </div>

      {/* Geometric Plan Drawing */}
      <div className="relative z-10 px-8 py-4 flex-1 flex items-center justify-center">
        {variant === 'hero' && (
          <svg className="w-full max-w-[340px] h-[220px]" viewBox="0 0 340 220" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Lawn Zone */}
            <rect x="20" y="20" width="300" height="180" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="2" />
            
            {/* Manicured Hedge Line */}
            <rect x="20" y="20" width="300" height="24" fill="#333333" />
            <line x1="20" y1="44" x2="320" y2="44" stroke="#000000" strokeWidth="2" />
            
            {/* Stone Stepping Path */}
            <rect x="140" y="44" width="60" height="26" fill="#F5F5F5" stroke="#E5E5E5" strokeWidth="1.5" />
            <rect x="140" y="80" width="60" height="26" fill="#F5F5F5" stroke="#E5E5E5" strokeWidth="1.5" />
            <rect x="140" y="116" width="60" height="26" fill="#F5F5F5" stroke="#E5E5E5" strokeWidth="1.5" />
            <rect x="140" y="152" width="60" height="26" fill="#F5F5F5" stroke="#E5E5E5" strokeWidth="1.5" />
            
            {/* Architectural Garden Beds */}
            <rect x="40" y="70" width="70" height="100" fill="#FAFAFA" stroke="#E5E5E5" strokeWidth="1.5" />
            <rect x="230" y="70" width="70" height="100" fill="#FAFAFA" stroke="#E5E5E5" strokeWidth="1.5" />
            
            {/* Measurement Guides */}
            <line x1="10" y1="20" x2="10" y2="200" stroke="#E63946" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="10" cy="20" r="2" fill="#E63946" />
            <circle cx="10" cy="200" r="2" fill="#E63946" />
            
            {/* Precision Axis */}
            <line x1="170" y1="10" x2="170" y2="210" stroke="#E5E5E5" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        )}

        {variant !== 'hero' && (
          <div className="text-center p-6 bg-white border border-[#E5E5E5] w-full max-w-[280px]">
            <div className="w-12 h-1 bg-[#E63946] mx-auto mb-3"></div>
            <div className="font-sora font-semibold text-sm text-[#000000] uppercase tracking-wide">
              {variant} Service Spec
            </div>
            <div className="font-inter text-xs text-[#666666] mt-1">
              Guaranteed Standard
            </div>
          </div>
        )}
      </div>

      {/* Footer Spec Label */}
      <div className="relative z-10 px-6 py-4 bg-white border-t border-[#E5E5E5] flex items-center justify-between text-[11px] font-inter text-[#666666]">
        <span className="font-semibold text-[#000000]">FIG 01. PROPERTY BLUEPRINT</span>
        <span className="text-[#E63946] font-medium tracking-wider uppercase">Vetted Precision</span>
      </div>
    </div>
  );
};
