import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl font-bold'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 group cursor-pointer ${className}`}>
      {/* Minimalist Gold Leaf + Oil Drop Icon */}
      <div className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#D4A72C] to-[#F1D477] p-0.5 shadow-md group-hover:scale-105 transition-transform duration-300 ${iconSizes[size]}`}>
        <div className="w-full h-full bg-[#080B08] rounded-full flex items-center justify-center p-1.5">
          <svg viewBox="0 0 24 24" fill="none" className="w-full h-full text-[#F1D477]" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Oil drop shape */}
            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" fill="url(#goldGradient)" fillOpacity="0.25" />
            {/* Leaf inner vein */}
            <path d="M12 7v10" stroke="#D4A72C" strokeWidth="1.75" />
            <path d="M12 11c1.5-1.5 3-1.5 3 0" stroke="#F1D477" strokeWidth="1.5" />
            <path d="M12 14c-1.5-1.5-3-1.5-3 0" stroke="#F1D477" strokeWidth="1.5" />
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D4A72C" />
                <stop offset="100%" stopColor="#F1D477" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      <div className="flex flex-col">
        <span className={`font-serif tracking-[0.2em] font-extrabold text-[#F5F1E6] ${textSizes[size]} leading-none`}>
          ZARVIQUE
        </span>
        <span className="text-[10px] tracking-[0.25em] text-[#D4A72C] uppercase font-semibold mt-0.5">
          HAIR GROWTH OIL
        </span>
      </div>
    </div>
  );
};
