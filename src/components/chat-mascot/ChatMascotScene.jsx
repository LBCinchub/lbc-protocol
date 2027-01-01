import React from 'react';
import LBCLogo from '@/components/LBCLogo';
import CuteRobot from './CuteRobot';

// The chat mascot scene: the cute robot standing in front of a wall, with
// the property's REAL logo hanging on the wall behind it. The logo is the
// central LBCLogo component (the approved transparent artwork, byte-exact)
// — never a redraw. The wall logo breathes with the app's canonical
// .logo-breathe glow (the header placement uses LBCLogo's own breathing
// 'footer' variant; the small launcher placement wraps the default variant
// in the same canonical class). The robot bobs gently; animations only
// run under prefers-reduced-motion: no-preference.
export default function ChatMascotScene({ variant = 'header' }) {
  const isHeader = variant === 'header';
  return (
    <div
      className={`relative w-full overflow-hidden shrink-0 ${isHeader ? 'h-[128px]' : 'h-full'}`}
      style={{
        background:
          'repeating-linear-gradient(90deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 26px), linear-gradient(180deg, #120A33 0%, #0A0620 72%, #060313 100%)',
      }}
      aria-hidden="true"
    >
      {/* logo on the wall */}
      <div className={`absolute left-1/2 -translate-x-1/2 ${isHeader ? 'top-3' : 'top-[7px]'}`}>
        {isHeader ? (
          <LBCLogo variant="footer" />
        ) : (
          <span className="logo-breathe inline-flex">
            <LBCLogo variant="default" />
          </span>
        )}
      </div>

      {/* baseboard */}
      <div className="absolute inset-x-0 bottom-0 h-[11%] bg-white/[0.05] border-t border-white/10" />

      {/* floor shadow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-[3%] rounded-[50%] bg-black/50 blur-[3px]"
        style={{ width: isHeader ? 74 : 40, height: isHeader ? 10 : 6 }}
      />

      {/* the robot, standing in front of the wall */}
      <div className="mascot-bob absolute left-1/2 -translate-x-1/2 bottom-[4%]">
        <CuteRobot
          eye="#A78BFA"
          accent="#7C3AED"
          accent2="#6366F1"
          style={{ height: isHeader ? 88 : 46, width: 'auto', display: 'block' }}
        />
      </div>
    </div>
  );
}
