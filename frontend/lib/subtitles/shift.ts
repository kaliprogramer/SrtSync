import type { ApplyScope, Cue } from "./types";

export function shiftCues(
  cues: Cue[],
  offsetMs: number,
  applyTo: ApplyScope,
  rangeFromMs: number,
  rangeToMs: number,
): Cue[] {
  if (offsetMs === 0) return cues;

  const result: Cue[] = [];

  for (const cue of cues) {
    const inRange =
      applyTo === "all" ||
      (cue.start >= rangeFromMs && cue.start <= rangeToMs);

    if (!inRange) {
      result.push(cue);
      continue;
    }

    const start = cue.start + offsetMs;
    const end = cue.end + offsetMs;

    if (end <= 0) continue;

    result.push({
      ...cue,
      start: Math.max(0, start),
      end: Math.max(0, end),
    });
  }

  return result;
}