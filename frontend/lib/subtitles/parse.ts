import type { Cue, SubFormat } from "./types";

const TIMESTAMP_PATTERN = /(?:(\d{1,3}):)?(\d{1,2}):(\d{2})[.,](\d{1,3})/;

/** Parses `00:01:23,450`, `01:23.450` or `00:01:23.450` into milliseconds. */
export function parseTimestamp(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const match = raw.match(TIMESTAMP_PATTERN);
  if (!match) return null;

  const [, hours, minutes, seconds, millis] = match;
  return (
    Number(hours ?? 0) * 3600000 +
    Number(minutes) * 60000 +
    Number(seconds) * 1000 +
    Number(millis.padEnd(3, "0").slice(0, 3))
  );
}

export function isSubtitleFile(file: File): boolean {
  return /\.(srt|vtt)$/i.test(file.name);
}

export function detectFormat(file: File): SubFormat {
  return /\.vtt$/i.test(file.name) ? "vtt" : "srt";
}

/** Reads SRT or VTT content into a list of cues, sorted by start time. */
export function parseSubtitles(content: string): Cue[] {
  const normalized = content.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const blocks = normalized.split(/\n{2,}/);
  const cues: Cue[] = [];

  for (const block of blocks) {
    const lines = block.split("\n").filter((line) => line.trim() !== "");
    if (lines.length === 0) continue;

    const first = lines[0].trim();
    if (/^WEBVTT/i.test(first) || /^(NOTE|STYLE|REGION)\b/i.test(first)) {
      continue;
    }

    const timingIndex = lines.findIndex((line) => line.includes("-->"));
    if (timingIndex === -1) continue;

    const [startRaw, endRaw] = lines[timingIndex].split("-->");
    const start = parseTimestamp(startRaw);
    const end = parseTimestamp(endRaw);
    if (start === null || end === null) continue;

    const text = lines
      .slice(timingIndex + 1)
      .join("\n")
      .trim();

    cues.push({ start, end: Math.max(start, end), text });
  }

  return cues.sort((a, b) => a.start - b.start);
}