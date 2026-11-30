"use client";

import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

type Props = {
  enabled: boolean;
  onEnabledChange: (value: boolean) => void;
  files: File[];
  onAddFiles: () => void;
  onRemoveFile: (index: number) => void;
  hasPrimaryFiles: boolean;
};

const fileKey = (file: File) => `${file.name}-${file.size}-${file.lastModified}`;

export function MergerPanel(props: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            Merge secondary tracks
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Every uploaded file is exported with these extra cues combined in.
          </p>
        </div>
        <Switch
          checked={props.enabled}
          onCheckedChange={props.onEnabledChange}
          disabled={props.files.length === 0}
          aria-label="Enable merging"
        />
      </div>

      <Button
        type="button"
        variant="outline"
        className="h-9 w-full border-slate-300 bg-white text-xs font-medium dark:border-slate-700 dark:bg-[#232938]"
        onClick={props.onAddFiles}
      >
        <Plus className="mr-1.5 size-3.5" />
        Add secondary .srt / .vtt files
      </Button>

      {!props.hasPrimaryFiles && (
        <p className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-700 dark:bg-amber-950/30 dark:text-amber-400">
          Upload a primary subtitle file first — secondary files are merged into
          it.
        </p>
      )}

      {props.files.length > 0 ? (
        <ul className="space-y-1.5">
          {props.files.map((file, index) => (
            <li
              key={fileKey(file)}
              className="flex items-center justify-between gap-2 rounded-lg border border-purple-200 bg-purple-50/80 px-2.5 py-1.5 text-xs dark:border-purple-500/30 dark:bg-purple-950/20"
            >
              <span className="truncate text-slate-700 dark:text-slate-200">
                {file.name}
              </span>
              <button
                type="button"
                onClick={() => props.onRemoveFile(index)}
                aria-label={`Remove ${file.name}`}
                className="shrink-0 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          No secondary files added yet.
        </p>
      )}
    </div>
  );
}