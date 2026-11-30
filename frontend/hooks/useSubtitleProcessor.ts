"use client";

import { useCallback, useState } from "react";
import {
  cleanCues,
  detectFormat,
  downloadTextFile,
  parseSubtitles,
  parseTimestamp,
  serializeCues,
  shiftCues,
  type ApplyScope,
  type CleanOptions,
  type Cue,
  type SubFormat,
} from "@/lib/subtitles";

type ProcessOptions = {
  selectedFiles: File[];
  secondaryFiles: File[];
  offsetMs: number;
  applyTo: ApplyScope;
  rangeFrom: string;
  rangeTo: string;
  enableMerge: boolean;
  enableClean: boolean;
  cleanOptions: CleanOptions;
  enableConvert: boolean;
  targetFormat: SubFormat;
};

export function useSubtitleProcessor() {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const process = useCallback(async (options: ProcessOptions) => {
    if (options.selectedFiles.length === 0 || processing) return;

    setProcessing(true);
    setError(null);
    setSuccess(null);

    try {
      const secondaryCues: Cue[] = [];
      if (options.enableMerge && options.secondaryFiles.length > 0) {
        for (const file of options.secondaryFiles) {
          secondaryCues.push(...parseSubtitles(await file.text()));
        }
      }

      const rangeFromMs = parseTimestamp(options.rangeFrom) ?? 0;
      const rangeToMs = parseTimestamp(options.rangeTo) ?? Number.POSITIVE_INFINITY;
      const outputs: { name: string; content: string }[] = [];

      for (const file of options.selectedFiles) {
        let cues = parseSubtitles(await file.text());
        if (cues.length === 0) continue;

        cues = shiftCues(
          cues,
          options.offsetMs,
          options.applyTo,
          rangeFromMs,
          rangeToMs,
        );

        if (options.enableMerge && secondaryCues.length > 0) {
          cues = [...cues, ...secondaryCues.map((cue) => ({ ...cue }))];
        }

        if (options.enableClean) {
          cues = cleanCues(cues, options.cleanOptions);
        } else {
          cues.sort((a, b) => a.start - b.start);
        }

        if (cues.length === 0) continue;

        const outputFormat = options.enableConvert
          ? options.targetFormat
          : detectFormat(file);

        outputs.push({
          name: `${file.name.replace(/\.(srt|vtt)$/i, "")}.${outputFormat}`,
          content: serializeCues(cues, outputFormat),
        });
      }

      if (outputs.length === 0) {
        setError(
          "Nothing to export — make sure your files contain valid subtitle cues.",
        );
        return;
      }

      outputs.forEach((output, index) => {
        window.setTimeout(
          () => downloadTextFile(output.name, output.content),
          index * 350,
        );
      });

      setSuccess(
        `Exported ${outputs.length} file${outputs.length > 1 ? "s" : ""}.`,
      );
    } catch {
      setError("Something went wrong while processing your files. Try again.");
    } finally {
      setProcessing(false);
    }
  }, [processing]);

  const clearMessages = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  return { processing, error, success, process, clearMessages };
}