import React from 'react';

// Cute, friendly standing robot — hand-built inline SVG (no generated
// artwork). Rounded head with a face screen, big eyes, a smile, blush
// cheeks, an antenna and a chest light. Accent colours are props so each
// LBC property's robot wears its own palette. Decorative by default.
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
      <line x1="60" y1="10" x2="60" y2="22" stroke="#B9C6DA" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="8" r="5.5" fill={accent2} />
      {/* ears */}
      <rect x="17" y="40" width="10" height="21" rx="5" fill={accent} />
      <rect x="93" y="40" width="10" height="21" rx="5" fill={accent} />
      {/* head */}
      <rect x="26" y="20" width="68" height="53" rx="16" fill="#E9EFF8" stroke="#B9C6DA" strokeWidth="1.5" />
      {/* face screen */}
      <rect x="34" y="28" width="52" height="37" rx="12" fill="#0A1120" />
      {/* eyes */}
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
      <rect x="53" y="73" width="14" height="6" fill="#B9C6DA" />
      {/* arms */}
      <rect x="22" y="82" width="11" height="27" rx="5.5" fill="#C9D5E8" transform="rotate(14 27 84)" />
      <rect x="87" y="82" width="11" height="27" rx="5.5" fill="#C9D5E8" transform="rotate(-14 93 84)" />
      {/* body */}
      <rect x="36" y="79" width="48" height="38" rx="12" fill="#E9EFF8" stroke="#B9C6DA" strokeWidth="1.5" />
      {/* chest light */}
      <circle cx="60" cy="95" r="6.5" fill={accent2} />
      <circle cx="60" cy="95" r="2.4" fill="#FFFFFF" opacity="0.85" />
      {/* legs */}
      <rect x="43" y="117" width="11" height="14" rx="4" fill="#C9D5E8" />
      <rect x="66" y="117" width="11" height="14" rx="4" fill="#C9D5E8" />
      {/* feet */}
      <ellipse cx="48" cy="135" rx="10.5" ry="4.6" fill={accent} />
      <ellipse cx="72" cy="135" rx="10.5" ry="4.6" fill={accent} />
    </svg>
  );
}
