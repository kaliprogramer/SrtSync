"use client";

import { Loader2 } from "lucide-react";
import { formatTimestamp, type Cue } from "@/lib/subtitles";

type Props = {
  fileName: string | null;
  cues: Cue[];
  total: number;
  loading: boolean;
  error: string | null;
  offsetLabel: string;
};

export function PreviewPanel(props: Props) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Live preview
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {props.fileName
              ? `First cues of ${props.fileName} with your current offset applied`
              : "Upload a file to preview its cues"}
          </p>
        </div>
        {props.fileName && !props.error && (
          <span className="rounded-full border border-purple-200 bg-purple-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-purple-700 dark:border-purple-500/30 dark:bg-purple-950/40 dark:text-purple-300">
            {props.offsetLabel}
          </span>
        )}
      </div>

      <div className="h-64 space-y-2 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#0f131c]">
        {props.loading && (
          <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Loader2 className="size-3.5 animate-spin" />
            Reading file…
          </p>
        )}
        {!props.loading && props.error && (
          <p className="text-xs text-red-600 dark:text-red-400">{props.error}</p>
        )}
        {!props.loading && !props.error && !props.fileName && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            No file selected yet.
          </p>
        )}
        {!props.loading && !props.error && props.fileName && props.cues.length === 0 && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            No cues to show.
          </p>
        )}
        {!props.loading &&
          !props.error &&
          props.cues.map((cue, index) => (
            <div
              key={index}
              className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-[#161b26]"
            >
              <p className="font-mono text-[10px] font-medium text-purple-600 dark:text-purple-400">
                {formatTimestamp(cue.start, "srt")} →{" "}
                {formatTimestamp(cue.end, "srt")}
              </p>
              <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {cue.text || "—"}
              </p>
            </div>
          ))}
      </div>

      {!props.loading && !props.error && props.total > props.cues.length && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Showing {props.cues.length} of {props.total} cues.
        </p>
      )}
    </div>
  );
}