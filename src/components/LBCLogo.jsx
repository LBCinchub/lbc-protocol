import React from 'react';

// The approved LBC Protocol logo artwork (violet rendition of the LBC
// node mark) with its black background field removed: alpha keyed from
// the artwork's own luminance, colours un-premultiplied — the same
// treatment as lbc.network. The mark's colours and shape are pixel-exact
// (compositing over black reproduces the approved original, max diff 1);
// background removal only, no redraw, recolour, crop, or filter. The
// original /lbc-protocol.png is untouched. The black tile, border and
// padding the mark used to sit in are gone — it now sits directly on
// the page wallpaper, big and readable like lbc.network's.
const LOGO_SRC = '/brand/lbc-protocol-logo-transparent.png';

export default function LBCLogo({ size = 32, className = '' }) {
  return (
    <span
      role="img"
      aria-label="LBC Protocol"
      className={`inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}>
      <img
        src={LOGO_SRC}
        alt="LBC Protocol"
        className="w-full h-full object-contain transition-all duration-300"
        draggable={false}
      />
    </span>
  );
}
