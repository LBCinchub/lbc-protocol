// Playful robot tricks (Tarek, Dec 31): like Jensen Huang talking to the
// little robots on the Nvidia stage — a visitor can type a simple command
// in the chat ("run", "jump", "take a nap") and the mascot robot in the
// chat scene performs it. Detection is deliberately small and explicit:
// whole-word matching against the command list below, nothing fuzzy. The
// chat's normal reply flow is untouched — the persona prompt plays along
// in character, and the animation fires locally regardless of the reply.
// Under prefers-reduced-motion no trick ever fires (the robot stays
// politely still); the chat components check that before setting a trick.

// Trick name -> on-screen duration in ms (matches the CSS keyframes).
export const ROBOT_TRICKS = {
  run: { duration: 1800 },
  jump: { duration: 800 },
  dance: { duration: 2000 },
  wave: { duration: 1400 },
  nap: { duration: 2600 },
  somersault: { duration: 1000 },
  sit: { duration: 1400 },
  stand: { duration: 900 },
};

// Command word -> trick. Checked in order, so "somersault"/"flip" win
// over the shorter words if a message somehow contains both.
const COMMANDS = [
  ['somersault', 'somersault'],
  ['backflip', 'somersault'],
  ['flip', 'somersault'],
  ['run', 'run'],
  ['jump', 'jump'],
  ['dance', 'dance'],
  ['wave', 'wave'],
  ['nap', 'nap'],
  ['sleep', 'nap'],
  ['sit', 'sit'],
  ['stand', 'stand'],
];

// Returns the trick name for a visitor message, or null when the message
// is not a trick command. Whole-word matching only: the message is split
// into letter-tokens, so "running" never matches "run" and "website"
// never matches "sit" — only the exact command words above count.
export function detectRobotTrick(text) {
  if (!text) return null;
  const words = new Set(
    String(text)
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter(Boolean),
  );
  for (const [word, trick] of COMMANDS) {
    if (words.has(word)) return trick;
  }
  return null;
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
