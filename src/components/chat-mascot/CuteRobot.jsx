import React from 'react';

// THE LBC bot — the one recognized chat mascot of the whole LBC
// ecosystem (Tarek, Dec 31): a cute glossy-white robot with a big rounded
// helmet head, a black face screen, two glowing cyan crescent "happy
// eyes", round ear pods, and a small white body with a chest panel.
// Original hand-built inline SVG recreation of the character Tarek
// picked — no stock artwork is embedded or traced.
//
// ONE bot, identical everywhere: this file is byte-identical in
// lbc-network, lbc-hub-app and lbc-protocol, and it takes NO colour
// props. A property's identity lives in its own logo on the wall behind
// the bot (see ChatMascotScene), never on the bot itself — if the bot
// ever changes, it changes once, here, in every repo at the same time.
//
// The 3D feel is all shading, polished Dec 31 to sit closer to the
// reference render: the white shells use rich multi-stop gradients with
// a soft top light, ambient occlusion pools where the head meets the
// neck and under the arms, a diagonal gloss sweeps the face screen with
// a faint secondary reflection low on the glass, the ear-pod rings are
// crisp concentric metal with a lit centre lens, panel lines stay
// whisper-subtle, the eye glow is a tight halo around a bright core, and
// a two-layer ground shadow (wide soft wash + tight contact patch)
// grounds the bot wherever it appears. Every gradient uses the bot's
// own fixed palette, so the shared def ids are safe across the many
// instances on a page (launcher, panel, intro).
//
// The right arm sits in a .robot-arm-r group so the wave trick can swing
// it (see the trick keyframes in index.css); the other tricks animate
// wrapper divs around this SVG. Decorative by default.
export default function CuteRobot({ className = '', style }) {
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
        {/* glossy white shells: bright top light, long soft falloff to a
            blue-grey base — more stops, smoother ramp */}
        <linearGradient id="mb-shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="22%" stopColor="#FBFDFE" />
          <stop offset="45%" stopColor="#EFF4F9" />
          <stop offset="68%" stopColor="#DCE7F1" />
          <stop offset="86%" stopColor="#C6D5E5" />
          <stop offset="100%" stopColor="#AEC3D9" />
        </linearGradient>
        <linearGradient id="mb-limb" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4F8FB" />
          <stop offset="55%" stopColor="#D7E3EE" />
          <stop offset="100%" stopColor="#A9BED4" />
        </linearGradient>
        {/* face screen: deep glass with a hint of deep blue at the top */}
        <linearGradient id="mb-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B2742" />
          <stop offset="38%" stopColor="#0A1122" />
          <stop offset="100%" stopColor="#02040A" />
        </linearGradient>
        {/* diagonal gloss that sweeps the screen and helmet */}
        <linearGradient id="mb-gloss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        {/* soft radial falloff for the screen's secondary reflection */}
        <radialGradient id="mb-gloss-soft" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        {/* gentle bottom shade laid over the white shells */}
        <linearGradient id="mb-shade-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="50%" stopColor="#000000" stopOpacity="0" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
        </linearGradient>
        {/* dark mechanical parts: neck, joints, hands, soles */}
        <linearGradient id="mb-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#333A45" />
          <stop offset="55%" stopColor="#1D2129" />
          <stop offset="100%" stopColor="#10131A" />
        </linearGradient>
        {/* chest panel: bright face, soft edge falloff */}
        <linearGradient id="mb-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#EDF3F9" />
          <stop offset="100%" stopColor="#D3E0EE" />
        </linearGradient>
        {/* ear-pod centre lens: lit white core, cooler rim */}
        <radialGradient id="mb-pod" cx="0.42" cy="0.38" r="0.75">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#E8F0F8" />
          <stop offset="100%" stopColor="#B9CBDE" />
        </radialGradient>
        <clipPath id="mb-screen-clip">
          <path d="M60 14 C77 14 88 25 88 39 C88 55 76 64 60 64 C44 64 32 55 32 39 C32 25 43 14 60 14 Z" />
        </clipPath>
        <clipPath id="mb-helmet-clip">
          <rect x="22" y="5" width="76" height="67" rx="31" />
        </clipPath>
        <clipPath id="mb-body-clip">
          <rect x="36" y="76" width="48" height="31" rx="11" />
        </clipPath>
        <filter id="mb-soft" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id="mb-soft-lg" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <filter id="mb-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>

      {/* ground shadow — two layers: a wide soft wash and a tight
          contact patch right under the boots */}
      <ellipse cx="60" cy="136" rx="33" ry="5" fill="#000000" opacity="0.18" filter="url(#mb-soft-lg)" />
      <ellipse cx="60" cy="136.5" rx="21" ry="3" fill="#000000" opacity="0.34" filter="url(#mb-soft)" />

      {/* legs — white shells with dark mechanical joints */}
      <rect x="40" y="102" width="13" height="19" rx="5" fill="url(#mb-limb)" />
      <rect x="67" y="102" width="13" height="19" rx="5" fill="url(#mb-limb)" />
      <rect x="40" y="109" width="13" height="4.5" fill="url(#mb-dark)" opacity="0.9" />
      <rect x="67" y="109" width="13" height="4.5" fill="url(#mb-dark)" opacity="0.9" />
      <rect x="40" y="116" width="13" height="4" fill="url(#mb-dark)" />
      <rect x="67" y="116" width="13" height="4" fill="url(#mb-dark)" />
      {/* ambient occlusion pooled in the gap between the legs */}
      <ellipse cx="60" cy="110" rx="7" ry="9" fill="#0A0F18" opacity="0.14" filter="url(#mb-soft)" />
      {/* boots — chunky glossy shoes on dark soles */}
      <rect x="35" y="119" width="23" height="13" rx="5.5" fill="url(#mb-shell)" />
      <rect x="35" y="119" width="23" height="13" rx="5.5" fill="url(#mb-shade-b)" />
      <rect x="62" y="119" width="23" height="13" rx="5.5" fill="url(#mb-shell)" />
      <rect x="62" y="119" width="23" height="13" rx="5.5" fill="url(#mb-shade-b)" />
      <rect x="38" y="121" width="8" height="3" rx="1.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="65" y="121" width="8" height="3" rx="1.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="33.5" y="130" width="26" height="5" rx="2.5" fill="url(#mb-dark)" />
      <rect x="60.5" y="130" width="26" height="5" rx="2.5" fill="url(#mb-dark)" />

      {/* left arm — hangs at the side, dark little hand */}
      <g transform="rotate(9 26 86)">
        <rect x="21" y="84" width="10.5" height="25" rx="5.25" fill="url(#mb-limb)" />
        <rect x="23" y="94" width="5" height="2" rx="1" fill="#39424F" opacity="0.75" />
        <rect x="20.5" y="105" width="10" height="10.5" rx="4" fill="url(#mb-dark)" />
        <line x1="23.8" y1="110.5" x2="23.8" y2="114" stroke="#59636F" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="27.2" y1="110.5" x2="27.2" y2="114" stroke="#59636F" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* right arm — grouped so the wave trick can swing it */}
      <g className="robot-arm-r">
        <g transform="rotate(-9 94 86)">
          <rect x="88.5" y="84" width="10.5" height="25" rx="5.25" fill="url(#mb-limb)" />
          <rect x="91" y="94" width="5" height="2" rx="1" fill="#39424F" opacity="0.75" />
          <rect x="89.5" y="105" width="10" height="10.5" rx="4" fill="url(#mb-dark)" />
          <line x1="92.8" y1="110.5" x2="92.8" y2="114" stroke="#59636F" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="96.2" y1="110.5" x2="96.2" y2="114" stroke="#59636F" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </g>

      {/* body — small glossy torso, lit from above */}
      <rect x="36" y="76" width="48" height="31" rx="11" fill="url(#mb-shell)" stroke="#A9BACD" strokeWidth="1" />
      <rect x="36" y="76" width="48" height="31" rx="11" fill="url(#mb-shade-b)" />
      {/* ambient occlusion: the head's shadow pooled across the chest
          top, and soft shade tucked under each arm */}
      <g clipPath="url(#mb-body-clip)">
        <ellipse cx="60" cy="77.5" rx="20" ry="4.5" fill="#000000" opacity="0.22" filter="url(#mb-soft)" />
        <ellipse cx="37.5" cy="92" rx="3" ry="8" fill="#000000" opacity="0.12" filter="url(#mb-soft)" />
        <ellipse cx="82.5" cy="92" rx="3" ry="8" fill="#000000" opacity="0.12" filter="url(#mb-soft)" />
      </g>
      {/* top edge highlight on the chest */}
      <rect x="43" y="78" width="34" height="2.4" rx="1.2" fill="#FFFFFF" opacity="0.65" />
      {/* subtle side seams on the torso shell */}
      <line x1="39.5" y1="85" x2="39.5" y2="99" stroke="#8FA0B5" strokeWidth="0.8" opacity="0.16" />
      <line x1="80.5" y1="85" x2="80.5" y2="99" stroke="#8FA0B5" strokeWidth="0.8" opacity="0.16" />
      {/* chest panel — the bot's signature plate, with two vent dashes */}
      <rect x="45" y="83" width="30" height="20" rx="5.5" fill="url(#mb-panel)" stroke="#39424F" strokeWidth="1.4" />
      <rect x="47.5" y="84.8" width="25" height="1.6" rx="0.8" fill="#FFFFFF" opacity="0.5" />
      <line x1="49.5" y1="87.5" x2="56.5" y2="87.5" stroke="#8FA0B5" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="49.5" y1="91" x2="54" y2="91" stroke="#8FA0B5" strokeWidth="1.5" strokeLinecap="round" />

      {/* shoulder caps — round pads over the arm tops */}
      <ellipse cx="32" cy="82" rx="7.5" ry="6" fill="url(#mb-shell)" stroke="#A9BACD" strokeWidth="0.75" />
      <ellipse cx="88" cy="82" rx="7.5" ry="6" fill="url(#mb-shell)" stroke="#A9BACD" strokeWidth="0.75" />
      <ellipse cx="29.5" cy="79.5" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.55" />
      <ellipse cx="85.5" cy="79.5" rx="3" ry="1.8" fill="#FFFFFF" opacity="0.55" />

      {/* neck — dark mechanical ring under the big head, its top edge
          sitting in the head's shadow */}
      <rect x="51" y="67" width="18" height="10" fill="url(#mb-dark)" />
      <rect x="51" y="67" width="18" height="3" fill="#000000" opacity="0.35" />
      <rect x="49" y="74" width="22" height="3.5" rx="1.75" fill="#39424F" />

      {/* head — the big glossy helmet */}
      <rect x="22" y="5" width="76" height="67" rx="31" fill="url(#mb-shell)" stroke="#A9BACD" strokeWidth="1" />
      <g clipPath="url(#mb-helmet-clip)">
        <rect x="22" y="5" width="76" height="67" fill="url(#mb-shade-b)" />
        {/* soft sheen pooling at the top of the helmet */}
        <ellipse cx="47" cy="13" rx="21" ry="6.5" fill="#FFFFFF" opacity="0.55" filter="url(#mb-soft)" />
        <path d="M18 5 L52 5 L34 40 L18 40 Z" fill="url(#mb-gloss)" opacity="0.32" />
        {/* faint panel seam curving over the crown, like the reference */}
        <path d="M63 6 C70 22 70 48 64 70" fill="none" stroke="#93A9C0" strokeWidth="0.9" opacity="0.3" />
        {/* soft rim light along the helmet's lower edge */}
        <path d="M28 62 Q60 76 92 62" fill="none" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.18" />
      </g>

      {/* face screen — black glass, egg-shaped, with a gloss sweep */}
      <path
        d="M60 14 C77 14 88 25 88 39 C88 55 76 64 60 64 C44 64 32 55 32 39 C32 25 43 14 60 14 Z"
        fill="url(#mb-screen)"
        stroke="#20242C"
        strokeWidth="1.5"
      />
      <g clipPath="url(#mb-screen-clip)">
        <path d="M28 14 L62 14 L40 64 L28 64 Z" fill="url(#mb-gloss)" />
        <ellipse cx="46" cy="22" rx="9" ry="4.5" fill="#FFFFFF" opacity="0.18" />
        {/* faint cyan ambience the glowing eyes cast on the glass */}
        <ellipse cx="60" cy="46" rx="25" ry="11" fill="#22D3EE" opacity="0.055" filter="url(#mb-soft-lg)" />
        {/* small secondary reflection, low on the right of the glass */}
        <ellipse cx="77" cy="55" rx="9" ry="4" transform="rotate(-24 77 55)" fill="url(#mb-gloss-soft)" opacity="0.5" />
        <ellipse cx="60" cy="65" rx="22" ry="4.5" fill="#FFFFFF" opacity="0.05" />
      </g>

      {/* eyes — glowing cyan crescents, happy closed-eye arcs; a tight
          halo hugging a bright core */}
      <g fill="none" strokeLinecap="round">
        <g stroke="#22D3EE" strokeWidth="7" opacity="0.38" filter="url(#mb-glow)">
          <path d="M40.5 43.5 Q48 35.5 55.5 43.5" />
          <path d="M64.5 43.5 Q72 35.5 79.5 43.5" />
        </g>
        <g stroke="#6FF3FF" strokeWidth="4.4">
          <path d="M40.5 43.5 Q48 35.5 55.5 43.5" />
          <path d="M64.5 43.5 Q72 35.5 79.5 43.5" />
        </g>
        <g stroke="#E3FDFF" strokeWidth="1.7" opacity="0.85">
          <path d="M40.5 43.5 Q48 35.5 55.5 43.5" />
          <path d="M64.5 43.5 Q72 35.5 79.5 43.5" />
        </g>
      </g>

      {/* ear pods — crisp concentric rings: dark housing with a rim-lit
          top edge, a metal ring, and a lit white centre lens */}
      <circle cx="20" cy="39" r="9" fill="url(#mb-dark)" stroke="#0B0D11" strokeWidth="1" />
      <path d="M13.5 33.5 A9 9 0 0 1 26.5 33.5" fill="none" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.28" />
      <circle cx="20" cy="39" r="7" fill="none" stroke="#93A7BC" strokeWidth="1.1" opacity="0.85" />
      <circle cx="20" cy="39" r="5.3" fill="url(#mb-pod)" />
      <circle cx="18.2" cy="36.8" r="1.6" fill="#FFFFFF" opacity="0.95" />
      <circle cx="21.6" cy="41.4" r="0.9" fill="#FFFFFF" opacity="0.35" />
      <circle cx="100" cy="39" r="9" fill="url(#mb-dark)" stroke="#0B0D11" strokeWidth="1" />
      <path d="M93.5 33.5 A9 9 0 0 1 106.5 33.5" fill="none" stroke="#FFFFFF" strokeWidth="1.1" opacity="0.28" />
      <circle cx="100" cy="39" r="7" fill="none" stroke="#93A7BC" strokeWidth="1.1" opacity="0.85" />
      <circle cx="100" cy="39" r="5.3" fill="url(#mb-pod)" />
      <circle cx="98.2" cy="36.8" r="1.6" fill="#FFFFFF" opacity="0.95" />
      <circle cx="101.6" cy="41.4" r="0.9" fill="#FFFFFF" opacity="0.35" />
    </svg>
  );
}
