import React, { useState } from 'react';
import { getConsentStatus, setConsentStatus } from '../utils/tracking';

interface ConsentBannerProps {
  onOpenPrivacy: () => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({ onOpenPrivacy }) => {
  const [status, setStatus] = useState(() => getConsentStatus());

  if (status !== 'unset') return null;

  const handleDecision = (choice: 'granted' | 'denied') => {
    setConsentStatus(choice);
    setStatus(choice);
  };

  return (
    <aside
      aria-label="Analytics consent"
      className="fixed bottom-5 left-5 right-5 sm:right-auto sm:max-w-md z-40 rounded-2xl border border-white/12 bg-[#0b0d14]/95 backdrop-blur-xl p-4 shadow-2xl"
    >
      <p className="text-xs leading-relaxed text-zinc-300">
        We use optional analytics to measure ad campaign performance and improve your experience.{' '}
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="text-blue-400 underline hover:text-blue-300 cursor-pointer"
        >
          Privacy Policy
        </button>
        .
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleDecision('granted')}
          className="min-h-[38px] rounded-lg bg-blue-600 px-3.5 text-xs font-semibold text-white hover:bg-blue-500 transition-colors cursor-pointer"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => handleDecision('denied')}
          className="min-h-[38px] rounded-lg border border-white/12 bg-white/5 px-3.5 text-xs font-medium text-zinc-300 hover:bg-white/10 transition-colors cursor-pointer"
        >
          Decline
        </button>
      </div>
    </aside>
  );
};
