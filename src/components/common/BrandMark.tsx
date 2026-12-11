import React from 'react';

interface BrandMarkProps {
  className?: string;
  light?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'h-10 w-10', light = false }) => {
  const stroke = light ? '#F8F5EE' : '#1B3B2B';
  const accent = light ? '#8DA897' : '#6B8E78';
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="21" stroke={stroke} strokeWidth="1.6" strokeOpacity="0.85" />
      <path
        d="M24 36V19"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M24 23C24 15.5 30 11 36 12C36 18 31 23 24 23Z"
        fill={accent}
        fillOpacity="0.28"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 27C24 21 18.5 17.5 13 18.5C13 23.5 17.5 27 24 27Z"
        fill={accent}
        fillOpacity="0.2"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M15 36H33"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
