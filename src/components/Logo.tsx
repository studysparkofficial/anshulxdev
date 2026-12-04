import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6 24L13.5 7H18.5L26 24H21.2L19.6 20.2H12.4L10.8 24H6ZM13.8 16.7H18.2L16 11.4L13.8 16.7Z"
            fill="url(#logoGrad)"
          />
          <circle cx="25" cy="8" r="2.2" fill="#60A5FA" />
          <defs>
            <linearGradient id="logoGrad" x1="6" y1="7" x2="26" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60A5FA" />
              <stop offset="1" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="text-lg font-bold tracking-tight text-white">
        Anshul<span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">X</span>Dev
      </span>
    </span>
  );
};
