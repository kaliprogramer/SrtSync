import type { Cue, SubFormat } from "./types";

export function formatTimestamp(ms: number, format: SubFormat): string {
  const total = Math.max(0, Math.round(ms));
  const hours = Math.floor(total / 3600000);
  const minutes = Math.floor((total % 3600000) / 60000);
  const seconds = Math.floor((total % 60000) / 1000);
  const millis = total % 1000;
  const separator = format === "srt" ? "," : ".";

  return (
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}${separator}` +
    `${String(millis).padStart(3, "0")}`
  );
}

/** `+00:00:01.500` / `-00:00:00.250` */
export function formatOffset(ms: number): string {
  const sign = ms < 0 ? "-" : "+";
  return `${sign}${formatTimestamp(Math.abs(ms), "vtt")}`;
}

export function serializeCues(cues: Cue[], format: SubFormat): string {
  const body = cues
    .map((cue, index) => {
      const timing =
        `${formatTimestamp(cue.start, format)} --> ` +
        `${formatTimestamp(cue.end, format)}`;
      return format === "srt"
        ? `${index + 1}\n${timing}\n${cue.text}`
        : `${timing}\n${cue.text}`;
    })
    .join("\n\n");

  return format === "vtt" ? `WEBVTT\n\n${body}\n` : `${body}\n`;
}