"use client";

import { useEffect, useState } from "react";
import {
  PREVIEW_CUE_LIMIT,
  parseSubtitles,
  parseTimestamp,
  shiftCues,
  type ApplyScope,
  type Cue,
} from "@/lib/subtitles";

type PreviewParams = {
  activeFile: File | null;
  offsetMs: number;
  applyTo: ApplyScope;
  rangeFrom: string;
  rangeTo: string;
};

export function useSubtitlePreview({
  activeFile,
  offsetMs,
  applyTo,
  rangeFrom,
  rangeTo,
}: PreviewParams) {
  const [cues, setCues] = useState<Cue[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (!activeFile) {
      setCues([]);
      setTotal(0);
      setError(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    activeFile
      .text()
      .then((content) => {
        if (cancelled) return;
        const parsed = parseSubtitles(content);

        if (parsed.length === 0) {
          setCues([]);
          setTotal(0);
          setError("No subtitle cues were found in this file.");
          return;
        }

        const from = parseTimestamp(rangeFrom) ?? 0;
        const to = parseTimestamp(rangeTo) ?? Number.POSITIVE_INFINITY;
        const shifted = shiftCues(parsed, offsetMs, applyTo, from, to);

        setCues(shifted.slice(0, PREVIEW_CUE_LIMIT));
        setTotal(shifted.length);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError("Could not read this file.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeFile, offsetMs, applyTo, rangeFrom, rangeTo]);

  return { cues, total, loading, error };
}