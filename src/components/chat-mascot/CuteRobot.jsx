import React from 'react';

// THE LBC bot — the one recognized chat mascot of the whole LBC
// ecosystem (Tarek, Dec 31): the glossy white robot with the big rounded
// helmet head, black face screen, glowing crescent "happy eyes", round
// ear pods and chunky boots. This is our own recreation artwork of the
// character Tarek picked (the Vecteezy license was researched and
// skipped on his word — the recreation is ours outright, with no
// per-site licence and no trademark restriction).
//
// PHOTO BOT, LAYERED (Dec 31, late): the bot is no longer a flat
// drawing. The master artwork (public/brand/bot/) was cut out of its
// cyan studio backdrop and split into real parts — head, torso, upper
// arm + forearm/hand per arm, leg/boot per leg — stacked as full-canvas
// layers so the chat can move him like a real little robot (2.5D puppet
// animation): he idles with a gentle head tilt and arm sway, and the 8
// trick commands (see robotTricks.js) are choreographed per part in
// index.css — the forearm really raises and waves, the legs really
// swing on a run, the shadow breathes with every jump. The one-time
// intro uses the same layered bot with simpler whole-body motion.
//
// ONE bot, identical everywhere: this component and the master artwork
// are the same in lbc-network, lbc-hub-app and lbc-protocol. The ONLY
// difference between properties is the glowing eye colour baked into
// each repo's own asset set — azure on LBC Network, blue-violet on
// LBC Hub, violet on LBC Protocol (Tarek: "change color of this eyes
// match each domain") — and the property's own logo on the wall behind
// him (see ChatMascotScene), never anything else on the bot.
//
// Every layer shares one canvas (the 666x1056 source crop), so the
// transform-origin percentages in index.css (.bot-*) line up across
// parts: shoulders, elbows, hips and the neck are real pivots. Layer
// order is back-to-front: legs, torso, arms, head. Decorative by
// default, exactly as the old SVG was.
const LAYERS = [
  ['bot-leg-l', 'leg-l'],
  ['bot-leg-r', 'leg-r'],
  ['bot-torso', 'torso'],
  ['bot-arm-l-upper', 'arm-l-upper'],
  ['bot-arm-l-fore', 'arm-l-fore'],
  ['bot-arm-r-upper', 'arm-r-upper'],
  ['bot-arm-r-fore', 'arm-r-fore'],
  ['bot-head', 'head'],
];

export default function CuteRobot({ className = '', style }) {
  return (
    <div
      className={`photo-bot ${className}`}
      style={{ ...style, aspectRatio: '666 / 1056' }}
      aria-hidden="true"
      role="presentation"
    >
      {/* soft ground shadow — part of the bot, so it travels with him in
          the intro and shrinks/stretches with jumps, runs and naps */}
      <div className="bot-shadow" />
      {LAYERS.map(([cls, name]) => (
        <div key={cls} className={`bot-layer ${cls}`}>
          <img src={`/brand/bot/bot-${name}.webp`} alt="" draggable="false" />
        </div>
      ))}
    </div>
  );
}
