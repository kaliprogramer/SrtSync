export type SubFormat = "srt" | "vtt";

export type Cue = {
  start: number; // ms
  end: number; // ms
  text: string;
};

export type CleanOptions = {
  sdh: boolean;
  overlap: boolean;
  styling: boolean;
  empty: boolean;
};

export type ApplyScope = "all" | "range";

export const DEFAULT_CLEAN_OPTIONS: CleanOptions = {
  sdh: true,
  styling: true,
  overlap: true,
  empty: true,
};

export const ACCEPTED_EXTENSIONS = [".srt", ".vtt"] as const;
export const MAX_OFFSET_MS =
  99 * 3600000 + 59 * 60000 + 59 * 1000 + 999;
export const PREVIEW_CUE_LIMIT = 6;