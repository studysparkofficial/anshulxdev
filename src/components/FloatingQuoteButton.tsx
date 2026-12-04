import React from 'react';
import { MessageSquarePlus } from 'lucide-react';

interface FloatingQuoteButtonProps {
  onClick: () => void;
}

export const FloatingQuoteButton: React.FC<FloatingQuoteButtonProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Get a Free Quote"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-blue-400/40 bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_32px_rgba(37,99,235,0.45)] transition-all hover:scale-[1.03] hover:from-blue-500 hover:to-indigo-500 active:scale-[0.98] cursor-pointer"
    >
      <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Get a Free Quote</span>
    </button>
  );
};
