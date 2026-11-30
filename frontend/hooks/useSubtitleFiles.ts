"use client";

import { useCallback, useMemo, useState } from "react";
import { isSubtitleFile } from "@/lib/subtitles";

const fileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

export function useSubtitleFiles() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondaryFiles, setSecondaryFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  const activeFile = selectedFiles[activeIndex] ?? null;

  const addPrimaryFiles = useCallback((incoming: File | File[] | null) => {
    if (!incoming) return;
    const list = Array.isArray(incoming) ? incoming : [incoming];
    const valid = list.filter(isSubtitleFile);

    if (valid.length === 0) {
      setError("Only .srt and .vtt files are supported.");
      return;
    }

    setError(null);
    setSelectedFiles((previous) => {
      const keys = new Set(previous.map(fileKey));
      const deduped = valid.filter((file) => !keys.has(fileKey(file)));
      return deduped.length > 0 ? [...previous, ...deduped] : previous;
    });
  }, []);

  const removePrimaryFile = useCallback((indexToRemove: number) => {
    setSelectedFiles((previous) => {
      const next = previous.filter((_, index) => index !== indexToRemove);
      setActiveIndex((current) => {
        if (next.length === 0) return 0;
        if (indexToRemove < current) return Math.max(0, current - 1);
        if (indexToRemove === current) return Math.min(current, next.length - 1);
        return current;
      });
      return next;
    });
  }, []);

  const clearPrimaryFiles = useCallback(() => {
    setSelectedFiles([]);
    setActiveIndex(0);
  }, []);

  const addSecondaryFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const list = Array.from(files).filter(isSubtitleFile);
    if (list.length === 0) {
      setError("Only .srt and .vtt files are supported.");
      return;
    }
    setError(null);
    setSecondaryFiles((previous) => {
      const keys = new Set(previous.map(fileKey));
      const deduped = list.filter((file) => !keys.has(fileKey(file)));
      return deduped.length > 0 ? [...previous, ...deduped] : previous;
    });
  }, []);

  const removeSecondaryFile = useCallback((indexToRemove: number) => {
    setSecondaryFiles((previous) =>
      previous.filter((_, index) => index !== indexToRemove),
    );
  }, []);

  return useMemo(
    () => ({
      selectedFiles,
      activeIndex,
      activeFile,
      secondaryFiles,
      error,
      setError,
      setActiveIndex,
      addPrimaryFiles,
      removePrimaryFile,
      clearPrimaryFiles,
      addSecondaryFiles,
      removeSecondaryFile,
    }),
    [
      selectedFiles,
      activeIndex,
      activeFile,
      secondaryFiles,
      error,
      addPrimaryFiles,
      removePrimaryFile,
      clearPrimaryFiles,
      addSecondaryFiles,
      removeSecondaryFile,
    ],
  );
}