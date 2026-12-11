export type RepeatMode = "off" | "all" | "one";

/**
 * Which queue position plays after `index`. Returns null when playback should stop.
 * `ended` is true when the song finished by itself, false when the listener pressed Next.
 */
export function nextIndex(opts: {
  index: number;
  length: number;
  shuffle: boolean;
  repeat: RepeatMode;
  ended: boolean;
  random?: () => number;
}): number | null {
  const { index, length, shuffle, repeat, ended } = opts;
  if (length === 0) return null;
  if (ended && repeat === "one") return index;
  if (shuffle && length > 1) {
    const random = opts.random ?? Math.random;
    const offset = 1 + Math.floor(random() * (length - 1));
    return (index + offset) % length;
  }
  if (index + 1 < length) return index + 1;
  if (ended && repeat === "off") return null;
  return 0;
}

export function previousIndex(index: number, length: number): number {
  if (length === 0) return 0;
  return index > 0 ? index - 1 : length - 1;
}
