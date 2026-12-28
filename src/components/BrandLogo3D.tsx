import type { MouseEvent } from 'react';
import { useState } from 'react';
import { AGENCY_CONFIG } from '../config/agency';

interface BrandLogo3DProps {
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

const EXTRUSION_LAYERS = [
  { offset: 1, color: '#9E7B38' },
  { offset: 2, color: '#826328' },
  { offset: 3, color: '#684E1D' },
  { offset: 4, color: '#4E3914' },
  { offset: 5, color: '#37280D' },
  { offset: 6, color: '#211706' },
];

export function BrandLogo3D({ variant = 'header', className = '' }: BrandLogo3DProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const label = AGENCY_CONFIG.name;

  function handleMouseMove(e: MouseEvent<HTMLSpanElement>) {
    if (variant !== 'hero') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  }

  function handleMouseLeave() {
    if (variant !== 'hero') return;
    setTilt({ rx: 0, ry: 0 });
  }

  if (variant === 'hero') {
    return (
      <span
        dir="ltr"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`logo-3d-stage inline-flex flex-col items-start select-none ${className}`}
      >
        <span
          className="logo-3d-tilt inline-flex items-center gap-3 sm:gap-4"
          style={{
            transform: `perspective(900px) rotateX(${7 + tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Minimalist sculpted 3D gold crest */}
          <svg
            aria-hidden="true"
            viewBox="0 0 40 40"
            className="h-9 w-9 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)] sm:h-11 sm:w-11"
          >
            <defs>
              <linearGradient id="oussa-crest-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF1C2" />
                <stop offset="32%" stopColor="#D4AF6A" />
                <stop offset="68%" stopColor="#9A742E" />
                <stop offset="100%" stopColor="#F0D28B" />
              </linearGradient>
              <linearGradient id="oussa-crest-depth" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6F511A" />
                <stop offset="100%" stopColor="#261B07" />
              </linearGradient>
            </defs>
            <path
              d="M20 4 L35 12.5 L35 29.5 L20 38 L5 29.5 L5 12.5 Z"
              fill="url(#oussa-crest-depth)"
              transform="translate(0, 2)"
            />
            <path
              d="M20 3 L34 11 L34 28 L20 36 L6 28 L6 11 Z"
              fill="#0E1218"
              stroke="url(#oussa-crest-gold)"
              strokeWidth="2.2"
            />
            <path
              d="M20 8 L29.5 13.5 L29.5 25.5 L20 31 L10.5 25.5 L10.5 13.5 Z"
              fill="none"
              stroke="#D4AF6A"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <circle
              cx="20"
              cy="19.5"
              r="5.6"
              fill="none"
              stroke="url(#oussa-crest-gold)"
              strokeWidth="2.2"
            />
          </svg>

          <span className="logo-3d-wordmark relative inline-block font-display text-[2.1rem] font-bold tracking-[0.16em] leading-none sm:text-[2.85rem] lg:text-[3.4rem]">
            {EXTRUSION_LAYERS.map((layer) => (
              <span
                key={layer.offset}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none whitespace-nowrap"
                style={{
                  color: layer.color,
                  transform: `translate(${layer.offset * 0.55}px, ${layer.offset * 0.9}px)`,
                }}
              >
                {label}
              </span>
            ))}
            <span className="logo-3d-face relative block whitespace-nowrap">
              {label}
            </span>
          </span>
        </span>

        <span
          aria-hidden="true"
          className="mt-2 h-[2px] w-full max-w-[290px] bg-gradient-to-r from-[#F4D996] via-[#D4AF6A]/65 to-transparent shadow-[0_2px_10px_rgba(212,175,106,0.45)] sm:max-w-[390px]"
        />
      </span>
    );
  }

  const isHeader = variant === 'header';

  return (
    <span
      dir="ltr"
      className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className={isHeader ? 'h-5 w-5 shrink-0 sm:h-6 sm:w-6' : 'h-6 w-6 shrink-0'}
      >
        <defs>
          <linearGradient
            id={isHeader ? 'oussa-hdr-gold' : 'oussa-ftr-gold'}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#FFF0BC" />
            <stop offset="45%" stopColor="#D4AF6A" />
            <stop offset="100%" stopColor="#926C25" />
          </linearGradient>
        </defs>
        <path
          d="M16 3 L28 9.8 L28 23.4 L16 30.2 L4 23.4 L4 9.8 Z"
          fill="#261B07"
          transform="translate(0, 1.4)"
        />
        <path
          d="M16 2 L27.5 8.5 L27.5 22 L16 28.5 L4.5 22 L4.5 8.5 Z"
          fill="#0E1218"
          stroke={`url(#${isHeader ? 'oussa-hdr-gold' : 'oussa-ftr-gold'})`}
          strokeWidth="2"
        />
        <circle
          cx="16"
          cy="15.2"
          r="4.5"
          fill="none"
          stroke={`url(#${isHeader ? 'oussa-hdr-gold' : 'oussa-ftr-gold'})`}
          strokeWidth="1.9"
        />
      </svg>

      <span
        className={`logo-3d-compact relative inline-block font-display font-bold tracking-[0.15em] leading-none whitespace-nowrap ${
          isHeader ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[1.75rem]'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 whitespace-nowrap text-[#5A4217]"
          style={{ transform: 'translate(1px, 2px)' }}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 whitespace-nowrap text-[#8F6E30]"
          style={{ transform: 'translate(0.5px, 1px)' }}
        >
          {label}
        </span>
        <span className="logo-3d-face relative block whitespace-nowrap">
          {label}
        </span>
      </span>
    </span>
  );
}
