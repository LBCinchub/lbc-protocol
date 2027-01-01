import React from 'react';

// ─── THE central LBC Protocol logo component ───
// Every logo rendered anywhere in this app goes through this component.
// To change the logo everywhere, change it HERE only: swap LOGO_SRC and/or
// adjust LOGO_SIZES. No other file may hardcode the logo asset path or
// render its own logo <img>.
//
// The artwork: the approved LBC Protocol logo (violet rendition of the LBC
// node mark) with its black background field removed: alpha keyed from
// the artwork's own luminance, colours un-premultiplied — the same
// treatment as lbc.network. The mark's colours and shape are pixel-exact
// (compositing over black reproduces the approved original, max diff 1);
// background removal only, no redraw, recolour, crop, or filter. The
// original /lbc-protocol.png is untouched. The black tile, border and
// padding the mark used to sit in are gone — it now sits directly on
// the page wallpaper, big and readable like lbc.network's.
//
// Static exceptions (files, not components — they cannot render this
// component, but they are all renditions of this same artwork):
//   - index.html: favicon-16/32/48.png, apple-touch-icon.png,
//     og:image / twitter:image / JSON-LD logo → /lbc-protocol.png
//   - public/manifest.json: pwa-icon-192/512.png, /lbc-protocol.png
export const LOGO_SRC = '/brand/lbc-protocol-logo-transparent.png';

// The one size scale for the whole app. Call sites pick a named variant;
// they never pass raw pixel sizes or local overrides.
export const LOGO_SIZES = {
  nav: 64, // sticky nav, top of page
  navScrolled: 56, // sticky nav, scrolled
  footer: 64, // footer brand block
  error: 56, // error / not-registered screen
  default: 32,
  wall: 96, // chat-mascot wall, panel scene (~1.5x footer)
  wallSm: 48, // chat-mascot wall, corner launcher scene (1.5x default)
};

// Placements that breathe: a slow 4s brightness/glow swell (the
// .logo-breathe keyframes in index.css; off under prefers-reduced-motion).
// Headers and large placements breathe; the tiny default placement stays
// calm so dense toolbars are never distracting.
const BREATHING_VARIANTS = new Set(['nav', 'navScrolled', 'footer', 'error', 'wall']);

export default function LBCLogo({ variant = 'default', className = '' }) {
  const size = LOGO_SIZES[variant] ?? LOGO_SIZES.default;
  const breathe = BREATHING_VARIANTS.has(variant);
  return (
    <span
      role="img"
      aria-label="LBC Protocol"
      className={`inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}>
      <img
        src={LOGO_SRC}
        alt="LBC Protocol"
        className={`w-full h-full object-contain transition-all duration-300${breathe ? ' logo-breathe' : ''}`}
        draggable={false}
      />
    </span>
  );
}
