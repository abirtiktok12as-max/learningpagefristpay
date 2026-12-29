import React from 'react';

interface SectionRibbonProps {
  children: React.ReactNode;
}

/**
 * Signature slanted emerald-to-lime section label tab matching:
 * "Three ways to earn", "Why choose us", "Team commission", "Recharge rebate".
 */
export const SectionRibbon: React.FC<SectionRibbonProps> = ({ children }) => (
  <div className="relative inline-flex items-center">
    {/* Translucent lime tail accent peeking behind the angled right edge */}
    <div
      aria-hidden="true"
      className="h-[34px] rounded-l-[14px] bg-gradient-to-r from-[#139c2b] to-[#63ec30] pr-9 pl-5 opacity-80"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 88% 100%, 0 100%)',
      }}
    >
      <span className="invisible whitespace-nowrap text-[16px] font-bold tracking-[-0.01em]">
        {children}
      </span>
    </div>

    {/* Primary green beveled ribbon label */}
    <h2
      className="fp-ribbon-shadow absolute inset-y-0 left-0 inline-flex items-center rounded-l-[14px] bg-gradient-to-r from-[#0b6838] via-[#0e912a] to-[#23c41e] pr-7 pl-5 text-[16px] font-bold leading-none tracking-[-0.01em] text-white whitespace-nowrap"
      style={{
        width: 'calc(100% - 11px)',
        clipPath: 'polygon(0 0, 100% 0, 89% 100%, 0 100%)',
      }}
    >
      {children}
    </h2>
  </div>
);
