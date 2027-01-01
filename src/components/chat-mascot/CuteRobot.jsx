import React from 'react';

// Cute, friendly standing robot — hand-built inline SVG (no generated
// artwork). Dark graphite body (sleek, like a little robot on a dark
// stage) with a near-black face screen, big glowing eyes, a smile, blush
// cheeks, an antenna and a chest light. Accent colours are props so each
// LBC property's robot wears its own palette: the eyes glow in `eye`,
// ears/feet/blush in `accent`, antenna ball and chest light in `accent2`.
//
// 3D pass: the depth is all shading, no new artwork — vertical gradients
// give the shells a soft top light, a diagonal gloss sweeps the face
// screen, a colour-agnostic shade overlay bevels every accent part
// (ears, feet, antenna ball, chest light), and a blurred ground shadow
// inside the SVG grounds the robot wherever it appears. The gradient
// stops use only the fixed graphite palette (identical in every
// instance, so the shared def ids are safe) plus white/black overlays —
// never the accent props — so multiple robots on one page (launcher,
// panel, intro) can never pick up each other's colours.
//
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
      <defs>
        {/* shells: soft light from above, darker base — the 3D roundness */}
        <linearGradient id="cr-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3D4457" />
          <stop offset="45%" stopColor="#272C38" />
          <stop offset="100%" stopColor="#151922" />
        </linearGradient>
        <linearGradient id="cr-limb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#272E3D" />
          <stop offset="100%" stopColor="#12151D" />
        </linearGradient>
        {/* face screen: deep glass, lighter at the top */}
        <linearGradient id="cr-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1524" />
          <stop offset="55%" stopColor="#04060B" />
          <stop offset="100%" stopColor="#010308" />
        </linearGradient>
        {/* diagonal gloss that sweeps the screen's top-left */}
        <linearGradient id="cr-gloss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        {/* gentle bottom shade laid over the shells */}
        <linearGradient id="cr-shade-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
        {/* bevel for accent parts: bright top edge, dark base — works
            over any accent colour, so it never carries a prop colour */}
        <linearGradient id="cr-accent-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.38" />
          <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="76%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.34" />
        </linearGradient>
        <clipPath id="cr-screen-clip">
          <rect x="34" y="28" width="52" height="37" rx="12" />
        </clipPath>
        <filter id="cr-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* ground shadow — grounds the robot in its own frame */}
      <ellipse cx="60" cy="137" rx="31" ry="4.2" fill="#000000" opacity="0.45" filter="url(#cr-soft)" />
      {/* antenna */}
      <line x1="60" y1="10" x2="60" y2="22" stroke="#4B5568" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="8" r="5.5" fill={accent2} />
      <circle cx="60" cy="8" r="5.5" fill="url(#cr-accent-shade)" />
      <circle cx="57.8" cy="5.6" r="1.9" fill="#FFFFFF" opacity="0.85" />
      {/* ears — accent with a bevelled shade overlay */}
      <rect x="17" y="40" width="10" height="21" rx="5" fill={accent} />
      <rect x="17" y="40" width="10" height="21" rx="5" fill="url(#cr-accent-shade)" />
      <rect x="93" y="40" width="10" height="21" rx="5" fill={accent} />
      <rect x="93" y="40" width="10" height="21" rx="5" fill="url(#cr-accent-shade)" />
      {/* head — dark graphite shell, lit from above */}
      <rect x="26" y="20" width="68" height="53" rx="16" fill="url(#cr-shell)" stroke="#4B5568" strokeWidth="1.5" />
      <rect x="26" y="20" width="68" height="53" rx="16" fill="url(#cr-shade-b)" />
      {/* soft sheen across the top of the shell */}
      <ellipse cx="60" cy="27" rx="24" ry="6" fill="#FFFFFF" opacity="0.1" />
      {/* face screen — deep glass with a diagonal gloss */}
      <rect x="34" y="28" width="52" height="37" rx="12" fill="url(#cr-screen)" />
      <g clipPath="url(#cr-screen-clip)">
        <path d="M30 28 L66 28 L44 65 L30 65 Z" fill="url(#cr-gloss)" />
        <ellipse cx="60" cy="66" rx="24" ry="5" fill="#FFFFFF" opacity="0.04" />
      </g>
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
      <rect x="53" y="73" width="14" height="6" fill="url(#cr-limb)" />
      {/* left arm */}
      <rect x="22" y="82" width="11" height="27" rx="5.5" fill="url(#cr-limb)" transform="rotate(14 27 84)" />
      {/* right arm — grouped so the wave trick can swing it */}
      <g className="robot-arm-r">
        <rect x="87" y="82" width="11" height="27" rx="5.5" fill="url(#cr-limb)" transform="rotate(-14 93 84)" />
      </g>
      {/* body — dark graphite shell, lit from above */}
      <rect x="36" y="79" width="48" height="38" rx="12" fill="url(#cr-shell)" stroke="#4B5568" strokeWidth="1.5" />
      <rect x="36" y="79" width="48" height="38" rx="12" fill="url(#cr-shade-b)" />
      {/* top edge highlight on the chest */}
      <rect x="42" y="81" width="36" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.07" />
      {/* chest light — glow halo, bevelled dome, bright core */}
      <circle cx="60" cy="95" r="9.5" fill={accent2} opacity="0.25" />
      <circle cx="60" cy="95" r="6.5" fill={accent2} />
      <circle cx="60" cy="95" r="6.5" fill="url(#cr-accent-shade)" />
      <circle cx="57.9" cy="92.8" r="2.1" fill="#FFFFFF" opacity="0.9" />
      {/* legs */}
      <rect x="43" y="117" width="11" height="14" rx="4" fill="url(#cr-limb)" />
      <rect x="66" y="117" width="11" height="14" rx="4" fill="url(#cr-limb)" />
      {/* feet — accent with a bevelled shade overlay */}
      <ellipse cx="48" cy="135" rx="10.5" ry="4.6" fill={accent} />
      <ellipse cx="48" cy="135" rx="10.5" ry="4.6" fill="url(#cr-accent-shade)" />
      <ellipse cx="72" cy="135" rx="10.5" ry="4.6" fill={accent} />
      <ellipse cx="72" cy="135" rx="10.5" ry="4.6" fill="url(#cr-accent-shade)" />
    </svg>
  );
}
