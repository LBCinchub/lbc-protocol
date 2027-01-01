import React from 'react';

// Cute, friendly standing robot — hand-built inline SVG (no generated
// artwork). Dark graphite body (sleek, like a little robot on a dark
// stage) with a near-black face screen, big glowing eyes, a smile, blush
// cheeks, an antenna and a chest light. Accent colours are props so each
// LBC property's robot wears its own palette: the eyes glow in `eye`,
// ears/feet/blush in `accent`, antenna ball and chest light in `accent2`.
// The right arm sits in a .robot-arm-r group so the wave trick can swing
// it (see the trick keyframes in index.css). Decorative by default.
export default function CuteRobot({
  eye = '#2E9BFF',
  accent = '#F08A1D',
  accent2 = '#A34FE0',
  className = '',
  style,
}) {
  return (
    <svg
      viewBox="0 0 120 142"
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
      role="presentation"
    >
      {/* antenna */}
      <line x1="60" y1="10" x2="60" y2="22" stroke="#4B5568" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="8" r="5.5" fill={accent2} />
      {/* ears */}
      <rect x="17" y="40" width="10" height="21" rx="5" fill={accent} />
      <rect x="93" y="40" width="10" height="21" rx="5" fill={accent} />
      {/* head — dark graphite shell */}
      <rect x="26" y="20" width="68" height="53" rx="16" fill="#272C38" stroke="#4B5568" strokeWidth="1.5" />
      {/* soft sheen across the top of the shell */}
      <ellipse cx="60" cy="27" rx="24" ry="6" fill="#FFFFFF" opacity="0.07" />
      {/* face screen */}
      <rect x="34" y="28" width="52" height="37" rx="12" fill="#04060B" />
      {/* eyes — glowing, with a soft halo */}
      <circle cx="49" cy="44" r="9.5" fill={eye} opacity="0.28" />
      <circle cx="71" cy="44" r="9.5" fill={eye} opacity="0.28" />
      <circle cx="49" cy="44" r="6" fill={eye} />
      <circle cx="71" cy="44" r="6" fill={eye} />
      <circle cx="51" cy="42" r="2" fill="#FFFFFF" />
      <circle cx="73" cy="42" r="2" fill="#FFFFFF" />
      {/* smile */}
      <path d="M52 55 Q60 61 68 55" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      {/* blush */}
      <ellipse cx="39.5" cy="55" rx="3.4" ry="2" fill={accent} opacity="0.55" />
      <ellipse cx="80.5" cy="55" rx="3.4" ry="2" fill={accent} opacity="0.55" />
      {/* neck */}
      <rect x="53" y="73" width="14" height="6" fill="#4B5568" />
      {/* left arm */}
      <rect x="22" y="82" width="11" height="27" rx="5.5" fill="#1C202A" transform="rotate(14 27 84)" />
      {/* right arm — grouped so the wave trick can swing it */}
      <g className="robot-arm-r">
        <rect x="87" y="82" width="11" height="27" rx="5.5" fill="#1C202A" transform="rotate(-14 93 84)" />
      </g>
      {/* body — dark graphite shell */}
      <rect x="36" y="79" width="48" height="38" rx="12" fill="#272C38" stroke="#4B5568" strokeWidth="1.5" />
      {/* chest light */}
      <circle cx="60" cy="95" r="6.5" fill={accent2} />
      <circle cx="60" cy="95" r="2.4" fill="#FFFFFF" opacity="0.85" />
      {/* legs */}
      <rect x="43" y="117" width="11" height="14" rx="4" fill="#1C202A" />
      <rect x="66" y="117" width="11" height="14" rx="4" fill="#1C202A" />
      {/* feet */}
      <ellipse cx="48" cy="135" rx="10.5" ry="4.6" fill={accent} />
      <ellipse cx="72" cy="135" rx="10.5" ry="4.6" fill={accent} />
    </svg>
  );
}
