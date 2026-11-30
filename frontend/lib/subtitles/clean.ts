import type { CleanOptions, Cue } from "./types";

export function cleanCueText(text: string, options: CleanOptions): string {
  let result = text;

  if (options.styling) {
    result = result.replace(/<[^>]*>/g, "");
    result = result.replace(/\{\\[^}]*\}/g, "");
  }

  if (options.sdh) {
    result = result.replace(/\[[^\]]*\]/g, "");
    result = result.replace(/\([^)]*\)/g, "");
    result = result.replace(/♪[^♪]*♪/g, "");
    result = result.replace(/♪/g, "");
  }

  return result
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

export function cleanCues(cues: Cue[], options: CleanOptions): Cue[] {
  let result = cues.map((cue) => ({
    ...cue,
    text: cleanCueText(cue.text, options),
  }));

  if (options.empty) {
    result = result.filter((cue) => cue.text !== "");
  }

  result.sort((a, b) => a.start - b.start);

  if (options.overlap) {
    for (let i = 0; i < result.length - 1; i += 1) {
      if (result[i].end > result[i + 1].start) {
        result[i] = { ...result[i], end: result[i + 1].start };
      }
    }
    result = result.filter((cue) => cue.end > cue.start);
  }

  return result;
}