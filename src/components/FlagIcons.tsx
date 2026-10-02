import React from 'react';

interface FlagProps {
  className?: string;
  title?: string;
}

/**
 * Cambodia National Flag (using user-provided high-resolution emblem)
 */
export const CambodiaFlag: React.FC<FlagProps> = ({ 
  className = 'w-5 h-3.5',
  title = 'Cambodia' 
}) => (
  <img
    src="/flag-kh.png"
    alt={title}
    className={`rounded-xs object-cover shrink-0 shadow-2xs border border-stone-200/60 select-none ${className}`}
  />
);

/**
 * English / United Kingdom Flag (using user-provided high-resolution emblem)
 */
export const EnglishFlag: React.FC<FlagProps> = ({ 
  className = 'w-5 h-3.5',
  title = 'English' 
}) => (
  <img
    src="/flag-en.png"
    alt={title}
    className={`rounded-xs object-cover shrink-0 shadow-2xs border border-stone-200/60 select-none ${className}`}
  />
);

export const UKFlag = EnglishFlag;
