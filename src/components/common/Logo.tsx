import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'header';
  variant?: 'light' | 'dark' | 'gold' | 'full';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  variant = 'dark',
}) => {
  // Sizing presets maintaining exact original aspect ratio and maximum vertical visibility
  const sizeClasses = {
    sm: 'h-10 sm:h-12 w-auto object-contain',
    md: 'h-14 sm:h-16 w-auto object-contain',
    header: 'h-[64px] sm:h-[76px] lg:h-[84px] w-auto max-w-[185px] sm:max-w-[205px] lg:max-w-[230px] object-contain',
    lg: 'h-20 sm:h-24 w-auto object-contain',
    xl: 'h-28 sm:h-36 w-auto object-contain',
  };

  const imageElement = (
    <img
      src="/logo.png"
      alt="J SMARTZ Mens Wear"
      className={`${sizeClasses[size]} object-contain select-none transition-transform duration-200 group-hover:scale-[1.02] ${className}`}
      loading="eager"
    />
  );

  // If in dark container (e.g. dark footer or admin dark card), present inside clean white card
  if (variant === 'light') {
    return (
      <div className="inline-flex items-center p-2 rounded-2xl bg-white shadow-md group">
        {imageElement}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center select-none group">
      {imageElement}
    </div>
  );
};
