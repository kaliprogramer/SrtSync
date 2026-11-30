"use client";

import { FileText, Trash2, X } from "lucide-react";
import { detectFormat } from "@/lib/subtitles";

type Props = {
  files: File[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onRemove: (index: number) => void;
  onClear: () => void;
};

const fileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

export function FileQueue(props: Props) {
  if (props.files.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Uploaded files ({props.files.length}) · click to preview
        </p>
        <button
          type="button"
          onClick={props.onClear}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-red-600 hover:underline dark:text-red-400"
        >
          <Trash2 className="size-3.5" />
          Clear all
        </button>
      </div>

      <ul className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
        {props.files.map((file, index) => {
          const isActive = index === props.activeIndex;
          return (
            <li
              key={fileKey(file)}
              className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 transition-colors ${
                isActive
                  ? "border-purple-500 bg-purple-50 dark:border-purple-500/60 dark:bg-purple-950/30"
                  : "border-slate-200 bg-white dark:border-slate-800 dark:bg-[#161b26]"
              }`}
            >
              <button
                type="button"
                onClick={() => props.onSelect(index)}
                aria-pressed={isActive}
                className="flex min-w-0 flex-1 items-center gap-2 text-left"
              >
                <FileText
                  className={`size-4 shrink-0 ${
                    isActive
                      ? "text-purple-600 dark:text-purple-400"
                      : "text-slate-400"
                  }`}
                />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-medium text-slate-800 dark:text-slate-100">
                    {file.name}
                  </span>
                  <span className="block text-[10px] text-slate-500 dark:text-slate-400">
                    {detectFormat(file).toUpperCase()} ·{" "}
                    {(file.size / 1024).toFixed(1)} KB
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => props.onRemove(index)}
                aria-label={`Remove ${file.name}`}
                className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="size-3.5" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}