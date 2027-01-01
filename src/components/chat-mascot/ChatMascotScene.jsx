import React from 'react';
import LBCLogo from '@/components/LBCLogo';
import CuteRobot from './CuteRobot';

// The chat mascot scene: the cute dark robot standing in front of a wall,
// with the property's REAL logo hanging on the wall behind it. The logo is
// the central LBCLogo component (the approved transparent artwork,
// byte-exact) — never a redraw. The wall logo breathes, and its light
// radiates from the CENTER of the logo outward — a radial core glow in
// the logo's own violet (.mascot-core-glow in index.css) swelling and
// easing on a ~4s cycle, like the bright middle of the LBC Network mark.
// The robot bobs gently; animations only run under
// prefers-reduced-motion: no-preference.
//
// When a visitor types a trick command in the chat ("run", "jump",
// "take a nap"...), the chat passes the trick name down and the robot
// performs it — see robotTricks.js and the .trick-* keyframes in
// index.css. Under reduced motion the chat never sets a trick.
export default function ChatMascotScene({ variant = 'header', trick = null }) {
  const isHeader = variant === 'header';
  return (
    <div
      className={`relative w-full shrink-0 ${isHeader ? 'h-[112px]' : 'h-full'}`}
      aria-hidden="true"
    >
      {/* wall — clipped to the scene box on its own layer, so the robot
          layer above it can overflow visibly when a trick needs room */}
      <div
        className={`absolute inset-0 overflow-hidden ${isHeader ? '' : 'rounded-2xl'}`}
        style={{
          background:
            'repeating-linear-gradient(90deg, rgba(255,255,255,0.028) 0 1px, transparent 1px 26px), linear-gradient(180deg, #120A33 0%, #0A0620 72%, #060313 100%)',
        }}
      >
        {/* baseboard */}
        <div className="absolute inset-x-0 bottom-0 h-[11%] bg-white/[0.05] border-t border-white/10" />
      </div>
      {/* logo on the wall — light radiating from its center outward */}
      <div className={`absolute left-1/2 -translate-x-1/2 ${isHeader ? 'top-3' : 'top-[7px]'}`}>
        <span
          className="mascot-wall-logo inline-flex"
          style={{
            '--mascot-glow': 'rgba(124,58,237,0.55)',
            '--mascot-glow-core': 'rgba(216,200,255,0.95)',
          }}
        >
          <span className="mascot-core-glow" />
          <span className="relative inline-flex">
            {isHeader ? <LBCLogo variant="footer" /> : <LBCLogo variant="default" />}
          </span>
        </span>
      </div>

      {/* floor shadow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-[3%] rounded-[50%] bg-black/50 blur-[3px]"
        style={{ width: isHeader ? 56 : 32, height: isHeader ? 8 : 5 }}
      />

      {/* the robot, standing in front of the wall */}
      <div
        className="absolute left-1/2 bottom-[4%]"
        style={{ transform: 'translateX(-50%)' }}
      >
        <div className={trick ? `mascot-trick trick-${trick}` : undefined}>
          <div className="mascot-bob">
            <CuteRobot
              eye="#A78BFA"
              accent="#7C3AED"
              accent2="#6366F1"
              style={{ height: isHeader ? 68 : 38, width: 'auto', display: 'block' }}
            />
          </div>
        </div>
        {trick === 'nap' && (
          <span className="mascot-zzz">
            Z<i>z</i>
            <i>z</i>
          </span>
        )}
      </div>
    </div>
  );
}
