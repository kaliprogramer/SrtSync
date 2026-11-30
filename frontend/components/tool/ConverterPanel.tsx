"use client";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import type { SubFormat } from "@/lib/subtitles";

type Props = {
  enabled: boolean;
  onEnabledChange: (value: boolean) => void;
  format: SubFormat;
  onFormatChange: (format: SubFormat) => void;
};

export function ConverterPanel(props: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            Convert output format
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Turned off, each file keeps its original format.
          </p>
        </div>
        <Switch
          checked={props.enabled}
          onCheckedChange={props.onEnabledChange}
          aria-label="Enable format conversion"
        />
      </div>

      <div
        className={`grid grid-cols-2 gap-2 ${props.enabled ? "" : "opacity-50"}`}
        aria-disabled={!props.enabled}
      >
        {(["srt", "vtt"] as const).map((option) => (
          <Button
            key={option}
            type="button"
            size="sm"
            disabled={!props.enabled}
            variant={props.format === option ? "default" : "outline"}
            onClick={() => props.onFormatChange(option)}
            className={`h-9 text-xs font-semibold uppercase ${
              props.format === option
                ? "bg-purple-600 text-white hover:bg-purple-500"
                : "border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-300"
            }`}
          >
            .{option}
          </Button>
        ))}
      </div>
    </div>
  );
}